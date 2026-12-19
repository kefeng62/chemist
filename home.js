(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const fmt = (value) => Math.floor(value).toLocaleString('ja-JP');

  function renderProgress() {
    const data = window.ChemistProgress.get();
    const need = window.ChemistProgress.requiredXp(data.rank);
    $('player-rank').textContent = fmt(data.rank);
    $('xp-progress').textContent = `${fmt(data.xp)} / ${fmt(need)} XP`;
    $('total-xp').textContent = fmt(data.totalXp);
    $('xp-bar').style.width = `${Math.min(100, data.xp / need * 100)}%`;
  }

  function renderMissions() {
    // ミッション機能を作成した後、各ゲームの達成数をここに接続します。
    const progress = {};
    document.querySelectorAll('[data-mission]').forEach((element) => {
      const item = progress[element.dataset.mission];
      element.textContent = item ? `${item.completed} / ${item.total}` : '-- / --';
    });
  }

  renderProgress();
  renderMissions();
  window.addEventListener('chemist:progress', renderProgress);
  window.addEventListener('storage', (event) => {
    if (event.key === window.ChemistProgress.storageKey) renderProgress();
  });
})();
