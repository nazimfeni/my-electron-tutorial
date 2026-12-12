// Builds the full text tutorial (Markdown) from the lesson data inside index.html.
// Run: node export-text.js   ->   electron-30-days-tutorial.md
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const parts = html.split('<script>');
const js = parts[parts.length - 1].split('</' + 'script>')[0];
const dataSrc = js.slice(js.indexOf('{') + 1, js.indexOf('/* state */'));
const { W, D, U, X, Q, GL, PJ, PROJ } = new Function(dataSrc + ';return { W, D, U, X, Q, GL, PJ, PROJ };')();

const clean = (s) => String(s)
  .replace(/<code>(.*?)<\/code>/g, '`$1`')
  .replace(/<[^>]+>/g, '')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ').trim();
const bn = (s) => String(s).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);
const lang = (label) => {
  const l = label.toLowerCase();
  if (l.endsWith('.json') && !l.includes('+')) return 'json';
  if (l.includes('.yml')) return 'yaml';
  if (l.endsWith('.css')) return 'css';
  if (l.endsWith('.html') && !l.includes('+')) return 'html';
  if (l.endsWith('.md')) return 'markdown';
  if (l.startsWith('terminal') || l === 'project structure') return l === 'project structure' ? 'text' : 'bash';
  return 'js';
};
const fence = (code, label) => '```' + lang(label) + '\n' + code.replace(/\r\n/g, '\n').replace(/\n$/, '') + '\n```\n';
const ACTOR = { u: 'user', r: 'renderer', p: 'preload', m: 'main', o: 'OS / disk', n: 'tool' };

// figures and tables from the hidden #figs block
const figsHtml = html.slice(html.indexOf('<div hidden id="figs">'), html.lastIndexOf('<script>'));
function figText(id) {
  const start = figsHtml.indexOf('<div id="' + id + '"');
  if (start < 0) return '';
  const next = figsHtml.indexOf('<div id="x', start + 10);
  const block = figsHtml.slice(start, next < 0 ? undefined : next);
  let out = '';
  for (const cap of block.matchAll(/<figcaption>([\s\S]*?)<\/figcaption>/g)) {
    const en = (cap[1].match(/<span class="en">([\s\S]*?)<\/span><span class="bn">/) || [])[1];
    const b = (cap[1].match(/<span class="bn">([\s\S]*?)<\/span>\s*$/) || [])[1];
    out += '> **Diagram:** ' + clean(en || cap[1]) + (b ? '  \n> ' + clean(b) : '') + '\n\n';
  }
  for (const t of block.matchAll(/<table[\s\S]*?<\/table>/g)) {
    const rows = [...t[0].matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((r) =>
      [...r[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map((c) => {
        const en = c[1].match(/<span class="en">([\s\S]*?)<\/span>/);
        const b = c[1].match(/<span class="bn">([\s\S]*?)<\/span>/);
        const txt = en && b ? clean(en[1]) + ' · ' + clean(b[1]) : clean(c[1]);
        return (txt || ' ').replace(/\|/g, '\\|');
      }));
    if (!rows.length) continue;
    out += '| ' + rows[0].join(' | ') + ' |\n|' + rows[0].map(() => ' --- ').join('|') + '|\n';
    out += rows.slice(1).map((r) => '| ' + r.join(' | ') + ' |').join('\n') + '\n\n';
  }
  for (const p of block.matchAll(/<p class="tcap">([\s\S]*?)<\/p>/g)) {
    const en = (p[1].match(/<span class="en">([\s\S]*?)<\/span>/) || [])[1];
    const b = (p[1].match(/<span class="bn">([\s\S]*?)<\/span>/) || [])[1];
    out += clean(en) + '  \n' + clean(b) + '\n\n';
  }
  return out;
}

let md = '';
md += '# Electron in 30 days · ৩০ দিনে Electron\n\n';
md += 'A day-by-day course for building desktop apps with Electron, in English and Bangla.  \n';
md += 'Electron দিয়ে ডেস্কটপ অ্যাপ তৈরির দিনভিত্তিক কোর্স, ইংরেজি ও বাংলায়।\n\n';
md += '**Interactive version · ইন্টারঅ্যাকটিভ সংস্করণ:** https://claude.ai/artifact/Wq71c8Bed8AcLNr9crFNsr\n\n';
md += '## How to use this tutorial · কীভাবে ব্যবহার করবেন\n\n';
md += '- One lesson a day, about an hour each. · প্রতিদিন একটি পাঠ, প্রায় এক ঘণ্টা।\n';
md += '- Each day: goal, key points, step-by-step, two examples, a flow, a deep dive and an exercise. · প্রতিদিন: লক্ষ্য, মূল বিষয়, ধাপে ধাপে, দুটি উদাহরণ, ফ্লো, গভীর ব্যাখ্যা ও অনুশীলন।\n';
md += '- Days ' + PROJ.join(', ') + ' are projects with complete source code. · দিন ' + bn(PROJ.join(', ')) + ' প্রজেক্ট, সম্পূর্ণ সোর্স কোডসহ।\n';
md += '- Each week ends with a quiz; answers follow the questions. · প্রতি সপ্তাহ শেষে কুইজ; উত্তর প্রশ্নের পরেই।\n\n';
md += '**Electron architecture · আর্কিটেকচার:** the main process (Node.js, one per app) controls windows and the OS; each window is a renderer (Chromium); `preload.js` is the only safe bridge between them, using IPC messages.  \n';
md += 'মেইন প্রসেস (Node.js, অ্যাপে একটি) উইন্ডো ও OS নিয়ন্ত্রণ করে; প্রতিটি উইন্ডো একটি রেন্ডারার (Chromium); `preload.js` IPC বার্তা দিয়ে এদের মধ্যে একমাত্র নিরাপদ সেতু।\n\n';

md += '## Course plan · কোর্স পরিকল্পনা\n\n| Week · সপ্তাহ | Days · দিন | Topic · বিষয় | Hours · ঘণ্টা |\n| --- | --- | --- | --- |\n';
md += W.map((w) => '| ' + w.n + ' | ' + w.a + '–' + w.b + ' | ' + w.t[0] + ' · ' + w.t[1] + ' | ~' + w.h + ' |').join('\n') + '\n\n';

md += '## Contents · সূচিপত্র\n\n';
for (const w of W) {
  md += '- **Week ' + w.n + ': ' + w.t[0] + ' · ' + w.t[1] + '**\n';
  for (let n = w.a; n <= w.b; n++) md += '  - Day ' + n + ': ' + D[n - 1].t[0] + ' · ' + D[n - 1].t[1] + '\n';
}
md += '- Glossary · শব্দকোষ\n\n---\n\n';

W.forEach((w, k) => {
  md += '## Week ' + w.n + ': ' + w.t[0] + ' · সপ্তাহ ' + bn(w.n) + ': ' + w.t[1] + '\n\n';
  md += w.s[0] + '  \n' + w.s[1] + '\n\n';
  md += '*Days ' + w.a + '–' + w.b + ' · about ' + w.h + ' hours · দিন ' + bn(w.a) + '–' + bn(w.b) + ' · প্রায় ' + bn(w.h) + ' ঘণ্টা*\n\n';

  for (let n = w.a; n <= w.b; n++) {
    const d = D[n - 1], x = X[n - 1];
    md += '### Day ' + n + ': ' + d.t[0] + ' · দিন ' + bn(n) + ': ' + d.t[1] + '\n\n';
    md += '**Goal · লক্ষ্য:** ' + clean(d.g[0]) + '  \n' + clean(d.g[1]) + '\n\n';
    md += '**Key points · মূল বিষয়**\n\n' + d.p.map((p) => '- ' + clean(p[0]) + '  \n  ' + clean(p[1])).join('\n') + '\n\n';
    md += '**Step by step · ধাপে ধাপে**\n\n' + x.s.map((s, i) => (i + 1) + '. ' + clean(s[0]) + '  \n   ' + clean(s[1])).join('\n') + '\n\n';
    md += '**Example 1 · উদাহরণ ১** (' + d.l + ')\n\n' + fence(d.c, d.l) + '\n';
    md += '**Example 2 · উদাহরণ ২** (' + x.e.l + ')  \n' + clean(x.e.d[0]) + '  \n' + clean(x.e.d[1]) + '\n\n' + fence(x.e.c, x.e.l) + '\n';
    md += '**Flow · ফ্লো:** ' + clean(x.f.c[0]) + ' · ' + clean(x.f.c[1]) + '\n\n';
    md += '```text\n' + x.f.n.map((nd) => '[' + ACTOR[nd[0]] + '] ' + nd[1] + ' (' + nd[2] + ')').join('\n   ↓\n') + '\n```\n\n';
    if (d.f) md += figText(d.f);
    md += '**Under the hood · ভেতরের কথা**\n\n' + clean(U[n - 1][0]) + '\n\n' + clean(U[n - 1][1]) + '\n\n';
    md += '**Try it · অনুশীলন:** ' + clean(d.x[0]) + '  \n' + clean(d.x[1]) + '\n\n';
    if (PJ[n]) {
      const p = PJ[n];
      md += '#### Complete source code: ' + p.dir + ' · সম্পূর্ণ সোর্স কোড\n\n' + p.run[0] + '  \n' + p.run[1] + '\n\n';
      for (const f of p.files) md += '`' + p.dir + '/' + f.f + '`\n\n' + fence(f.c, f.f) + '\n';
    }
    md += '---\n\n';
  }

  md += '### Week ' + w.n + ' quiz · সপ্তাহ ' + bn(w.n) + ' কুইজ\n\n';
  Q[k].forEach((q, i) => {
    md += (i + 1) + '. ' + q.q[0] + ' · ' + q.q[1] + '\n';
    q.o.forEach((o, j) => { md += '   - ' + 'abc'[j] + ') ' + o[0] + (o[1] !== o[0] ? ' · ' + o[1] : '') + '\n'; });
    md += '\n   **Answer · উত্তর:** ' + 'abc'[q.a] + ') ' + q.e[0] + ' · ' + q.e[1] + '\n\n';
  });
  md += '---\n\n';
});

md += '## Glossary · শব্দকোষ\n\n| Term | English | বাংলা |\n| --- | --- | --- |\n';
md += GL.map((g) => '| ' + g[0] + ' | ' + g[1] + ' | ' + g[2] + ' |').join('\n') + '\n\n';
md += '## After day 30 · ৩০ দিনের পরে\n\n';
md += 'Rebuild the notes app with a framework: `npm init electron-app@latest my-app -- --template=vite` gives you Forge + Vite; add React or Vue and TypeScript on top. Read the official security checklist and Electron Fiddle examples at electronjs.org/docs.  \n';
md += 'একটি ফ্রেমওয়ার্ক দিয়ে নোট অ্যাপটি আবার বানান: `npm init electron-app@latest my-app -- --template=vite` দিলে Forge + Vite পাবেন, এর উপর React/Vue ও TypeScript যোগ করুন। electronjs.org/docs-এ অফিসিয়াল নিরাপত্তা চেকলিস্ট ও Electron Fiddle উদাহরণ পড়ুন।\n';

const out = path.join(__dirname, 'electron-30-days-tutorial.md');
fs.writeFileSync(out, md);
console.log('wrote', out, (md.length / 1024).toFixed(0) + ' KB,', md.split('\n').length, 'lines');
