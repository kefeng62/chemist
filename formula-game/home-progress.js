// 式量計算ホーム画面の共通プレイヤー情報と最速タイム表示
(() => {
  const progress = document.getElementById('home-player-progress');
  const home = document.getElementById('home-screen');
  const cards = document.getElementById('level-cards');
  const resultScreen = document.getElementById('result-screen');
  if (!progress || !home || !cards || !resultScreen) return;

  function xpNeeded(rank) {
    if (window.ChemistProgress) return window.ChemistProgress.requiredXp(rank);
    if (rank <= 10) return 500 * rank + 500;
    if (rank <= 50) return 300 * rank + 5500;
    if (rank <= 200) return 21000;
    return 30000;
  }
  function renderProgress() {
    const data = window.ChemistProgress ? window.ChemistProgress.get() : {
      rank: Number(localStorage.getItem('formula-player-rank') || 1),
      xp: Number(localStorage.getItem('formula-player-xp') || 0)
    };
    let total = data.xp;
    if (window.ChemistProgress) total = data.totalXp;
    else for (let r = 1; r < data.rank; r++) total += xpNeeded(r);
    progress.textContent = `PLAYER RANK ${data.rank}　次のランクまで ${data.xp} / ${xpNeeded(data.rank)} XP　累計 ${total} XP`;
  }
  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainder = seconds - minutes * 60;
    return `${minutes}:${remainder.toFixed(2).padStart(5, '0')}`;
  }
  function renderFastestTimes() {
    cards.querySelectorAll('.level-card').forEach(card => {
      const match = card.className.match(/level-(\d+)/);
      if (!match) return;
      const level = Number(match[1]);
      const label = card.querySelector('.fastest-time');
      if (!label) return;
      let fastest = Number(localStorage.getItem(`formula-game-fastest-${level}`) || 0);
      fastest = Number.isFinite(fastest) && fastest > 0 ? fastest : 0;
      label.textContent = fastest > 0 ? `最速タイム：${formatTime(fastest)}` : '最速タイム：--:--.--';
    });
  }
  renderProgress(); renderFastestTimes();
  new MutationObserver(renderProgress).observe(home, { attributes: true, attributeFilter: ['class'] });
  new MutationObserver(renderFastestTimes).observe(cards, { childList: true });
  new MutationObserver(renderFastestTimes).observe(resultScreen, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('chemist:progress', renderProgress);
  window.addEventListener('storage', renderProgress);
})();
