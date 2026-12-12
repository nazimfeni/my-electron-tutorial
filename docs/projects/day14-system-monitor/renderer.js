const $ = (id) => document.getElementById(id);
const history = [];
const canvas = $('spark');
const ctx = canvas.getContext('2d');

function drawSpark() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.beginPath();
  history.forEach((v, i) => {
    const x = (i / 59) * canvas.width;
    const y = canvas.height - (v / 100) * (canvas.height - 4) - 2;
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  });
  ctx.strokeStyle = '#8fdcc3';
  ctx.lineWidth = 2;
  ctx.stroke();
}

async function refresh() {
  const s = await window.api.stats();
  $('host').textContent = s.host + ' · ' + s.platform;
  $('memBar').style.width = s.usedPct + '%';
  $('memBar').classList.toggle('high', s.usedPct > 80);
  $('memText').textContent = s.usedPct + '% used · ' + s.usedGB + ' of ' + s.totalGB + ' GB';
  $('cpu').textContent = s.cpuCount + ' × ' + s.cpuModel;
  $('uptime').textContent = s.uptimeH + ' hours';

  history.push(s.usedPct);
  if (history.length > 60) history.shift();   // keep the last 2 minutes
  drawSpark();
}

refresh();
setInterval(refresh, 2000);
