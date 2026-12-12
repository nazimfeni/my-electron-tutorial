let count = Number(localStorage.getItem('count')) || 0;
const view = document.getElementById('count');

function render() {
  view.textContent = count;
}

function save() {
  localStorage.setItem('count', count);  // survives restarts
  render();
}

document.getElementById('plus').addEventListener('click', () => { count++; save(); });
document.getElementById('minus').addEventListener('click', () => { count--; save(); });
document.getElementById('reset').addEventListener('click', () => { count = 0; save(); });

// keyboard shortcuts
document.addEventListener('keydown', (e) => {
  if (e.key === '+' || e.key === 'ArrowUp') document.getElementById('plus').click();
  if (e.key === '-' || e.key === 'ArrowDown') document.getElementById('minus').click();
  if (e.key === '0') document.getElementById('reset').click();
});

render();
