const targetInput = document.getElementById('target');
const scanBtn = document.getElementById('scan');
const typeBtns = document.querySelectorAll('.tbtn');
const grid = document.getElementById('grid');
const sModules = document.getElementById('sModules');
const sHits = document.getElementById('sHits');
const sState = document.getElementById('sState');
let selectedType = 'username';
let cards = {};
typeBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    typeBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedType = btn.dataset.type;
    targetInput.placeholder = 'Enter ' + selectedType + '...';
  });
});
scanBtn.addEventListener('click', runScan);
function runScan() {
  const value = targetInput.value.trim();
  if (!value) { alert('Please enter a target.'); return; }
  grid.innerHTML = ''; cards = {};
  sModules.textContent = '0'; sHits.textContent = '0';
  sState.textContent = 'Running'; sState.className = 'status running';
  scanBtn.disabled = true;
  const mods = MODULES.filter(m => m.targets.includes(selectedType) || m.targets.includes('all'));
  sModules.textContent = mods.length;
  mods.forEach(mod => {
    const card = document.createElement('div');
    card.className = 'card'; card.id = 'card-' + mod.id;
    card.innerHTML = '<div class="cat">' + mod.category + '</div><h4>' + mod.name + '</h4><div class="status running">Running…</div>';
    grid.appendChild(card); cards[mod.id] = card;
  });
  (async () => {
    let hits = 0;
    for (const mod of mods) {
      const card = cards[mod.id];
      const statusEl = card.querySelector('.status');
      try {
        const res = await mod.run(value);
        const old = card.querySelector('.data'); const oldSim = card.querySelector('.sim');
        if (old) old.remove(); if (oldSim) oldSim.remove();
        statusEl.textContent = res.status === 'skipped' ? 'Skipped' : res.status === 'err' ? 'Error' : res.status === 'sim' ? 'Simulation' : 'OK';
        statusEl.className = 'status ' + (res.status === 'skipped' ? 'warn' : res.status === 'err' ? 'err' : res.status === 'sim' ? 'warn' : 'ok');
        if (res.detail) { const d = document.createElement('div'); d.className = 'data'; d.textContent = res.detail; card.appendChild(d); }
        if (res.status === 'sim') { const sim = document.createElement('div'); sim.className = 'sim'; sim.textContent = 'Educational simulation — not live data.'; card.appendChild(sim); }
        if (res.status === 'ok' || res.status === 'sim') hits++;
      } catch (e) {
        statusEl.textContent = 'Error'; statusEl.className = 'status err';
        const d = document.createElement('div'); d.className = 'data'; d.textContent = 'Unexpected error: ' + e.message; card.appendChild(d);
      }
      sHits.textContent = hits;
      await sleep(180);
    }
    sState.textContent = 'Complete'; sState.className = 'status ok'; scanBtn.disabled = false;
  })();
}
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }