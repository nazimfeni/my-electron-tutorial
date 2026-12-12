// Embeds the tested project sources from ./projects into index.html (between the PJ markers).
// Run: node embed-projects.js
const fs = require('node:fs');
const path = require('node:path');

const root = __dirname;
const projects = {
  7: { dir: 'counter-app', src: 'day07-counter-app',
       files: ['package.json', 'main.js', 'index.html', 'styles.css', 'renderer.js'],
       run: ['Make a folder called counter-app, create these five files, then run npm install and npm start.',
             'counter-app নামে ফোল্ডার বানিয়ে এই পাঁচটি ফাইল তৈরি করুন, তারপর npm install ও npm start চালান।'] },
  14: { dir: 'system-monitor', src: 'day14-system-monitor',
       files: ['package.json', 'main.js', 'preload.js', 'index.html', 'styles.css', 'renderer.js'],
       run: ['Six files, one folder. npm install, then npm start: the numbers refresh every two seconds.',
             'এক ফোল্ডারে ছয়টি ফাইল। npm install, তারপর npm start: সংখ্যাগুলো প্রতি দুই সেকেন্ডে বদলাবে।'] },
  21: { dir: 'notes-editor', src: 'day21-notes-editor',
       files: ['package.json', 'main.js', 'preload.js', 'index.html', 'styles.css', 'renderer.js'],
       run: ['A full editor: New, Open, Save, Save As from the menu or toolbar, safe saving, and a prompt before closing with unsaved work.',
             'পূর্ণ এডিটর: মেনু বা টুলবার থেকে New, Open, Save, Save As, নিরাপদ সেভ, এবং সেভ না করে বন্ধ করলে সতর্কতা।'] },
  30: { dir: 'daily-notes', src: 'day30-daily-notes',
       files: ['package.json', 'README.md', 'forge.config.js', 'src/main.js', 'src/windows.js', 'src/menu.js', 'src/ipc.js', 'src/db.js', 'src/preload.js',
               'src/renderer/index.html', 'src/renderer/styles.css', 'src/renderer/renderer.js', 'tests/app.spec.js'],
       run: ['Keep the folder structure exactly as the tab names show. npm install, npm start. Notes, search, autosave, export, reminders, menu, tray (with assets/icon.png) and tests all work.',
             'ট্যাবের নাম অনুযায়ী ফোল্ডার কাঠামো হুবহু রাখুন। npm install, npm start। নোট, সার্চ, অটোসেভ, এক্সপোর্ট, রিমাইন্ডার, মেনু, ট্রে (assets/icon.png সহ) ও টেস্ট সব কাজ করে।'] }
};

const data = {};
for (const [day, p] of Object.entries(projects)) {
  data[day] = {
    dir: p.dir,
    run: p.run,
    files: p.files.map((f) => ({
      f,
      c: fs.readFileSync(path.join(root, 'projects', p.src, f), 'utf8').replace(/\r\n/g, '\n').replace(/\n$/, '')
    }))
  };
}

// "</" would end the inline <script>; "<\/" is the same string in JavaScript
// escape every "<" so no tag-like text ever appears inside the inline script
const js = 'const PJ = ' + JSON.stringify(data).replace(/</g, '\\u003C') + ';';
const file = path.join(root, 'index.html');
const html = fs.readFileSync(file, 'utf8');
const out = html.replace(/\/\*PJ-START\*\/[\s\S]*?\/\*PJ-END\*\//, () => '/*PJ-START*/' + js + '/*PJ-END*/');
if (out === html && !html.includes('/*PJ-START*/')) throw new Error('PJ markers not found');
fs.writeFileSync(file, out);
console.log('embedded', Object.values(data).reduce((a, p) => a + p.files.length, 0), 'files');
