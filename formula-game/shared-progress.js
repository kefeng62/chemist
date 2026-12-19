/* Chemist共通プレイヤーデータ。既存の式量計算データは初回のみ移行する。 */
(function (global) {
  'use strict';
  const STORAGE_KEY = 'chemist_shared_player_v1';

  function requiredXp(rank) {
    if (rank <= 10) return 500 * rank + 500;
    if (rank <= 50) return 300 * rank + 5500;
    if (rank <= 200) return 21000;
    return 30000;
  }

  function normalize(raw) {
    const data = raw && typeof raw === 'object' ? raw : {};
    return {
      rank: Math.max(1, Math.floor(Number(data.rank) || 1)),
      xp: Math.max(0, Math.floor(Number(data.xp) || 0)),
      totalXp: Math.max(0, Math.floor(Number(data.totalXp) || 0))
    };
  }

  function migrateLegacy() {
    const oldRank = Math.max(1, Math.floor(Number(localStorage.getItem('formula-player-rank')) || 1));
    const oldXp = Math.max(0, Math.floor(Number(localStorage.getItem('formula-player-xp')) || 0));
    let totalXp = oldXp;
    for (let rank = 1; rank < oldRank; rank++) totalXp += requiredXp(rank);
    return normalize({ rank: oldRank, xp: oldXp, totalXp });
  }

  function get() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored !== null) return normalize(JSON.parse(stored));
      const migrated = migrateLegacy();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
      return migrated;
    } catch (_) { return migrateLegacy(); }
  }

  function save(data) {
    const clean = normalize(data);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(clean)); }
    catch (error) { console.warn('プレイヤーデータを保存できませんでした。', error); }
    global.dispatchEvent(new CustomEvent('chemist:progress', { detail: clean }));
    return clean;
  }

  function addXp(amount) {
    const earned = Math.max(0, Math.round(Number(amount) || 0));
    const data = get();
    data.xp += earned;
    data.totalXp += earned;
    while (data.xp >= requiredXp(data.rank)) {
      data.xp -= requiredXp(data.rank);
      data.rank += 1;
    }
    return save(data);
  }

  global.ChemistProgress = Object.freeze({ storageKey: STORAGE_KEY, get, save, addXp, requiredXp });
})(window);
