# Electron in 30 days · ৩০ দিনে Electron

A day-by-day course for building desktop apps with Electron, in English and Bangla.  
Electron দিয়ে ডেস্কটপ অ্যাপ তৈরির দিনভিত্তিক কোর্স, ইংরেজি ও বাংলায়।

**Interactive version · ইন্টারঅ্যাকটিভ সংস্করণ:** https://claude.ai/artifact/Wq71c8Bed8AcLNr9crFNsr

## How to use this tutorial · কীভাবে ব্যবহার করবেন

- One lesson a day, about an hour each. · প্রতিদিন একটি পাঠ, প্রায় এক ঘণ্টা।
- Each day: goal, key points, step-by-step, two examples, a flow, a deep dive and an exercise. · প্রতিদিন: লক্ষ্য, মূল বিষয়, ধাপে ধাপে, দুটি উদাহরণ, ফ্লো, গভীর ব্যাখ্যা ও অনুশীলন।
- Days 7, 14, 21, 30 are projects with complete source code. · দিন ৭, ১৪, ২১, ৩০ প্রজেক্ট, সম্পূর্ণ সোর্স কোডসহ।
- Each week ends with a quiz; answers follow the questions. · প্রতি সপ্তাহ শেষে কুইজ; উত্তর প্রশ্নের পরেই।

**Electron architecture · আর্কিটেকচার:** the main process (Node.js, one per app) controls windows and the OS; each window is a renderer (Chromium); `preload.js` is the only safe bridge between them, using IPC messages.  
মেইন প্রসেস (Node.js, অ্যাপে একটি) উইন্ডো ও OS নিয়ন্ত্রণ করে; প্রতিটি উইন্ডো একটি রেন্ডারার (Chromium); `preload.js` IPC বার্তা দিয়ে এদের মধ্যে একমাত্র নিরাপদ সেতু।

## Course plan · কোর্স পরিকল্পনা

| Week · সপ্তাহ | Days · দিন | Topic · বিষয় | Hours · ঘণ্টা |
| --- | --- | --- | --- |
| 1 | 1–7 | Foundations · ভিত্তি | ~7 |
| 2 | 8–14 | Processes and IPC · প্রসেস ও IPC | ~10 |
| 3 | 15–21 | Native desktop features · নেটিভ ডেস্কটপ ফিচার | ~11 |
| 4 | 22–28 | Data, security and shipping · ডেটা, নিরাপত্তা ও প্রকাশ | ~12 |
| 5 | 29–30 | Release and capstone · রিলিজ ও চূড়ান্ত প্রজেক্ট | ~5 |

## Contents · সূচিপত্র

- **Week 1: Foundations · ভিত্তি**
  - Day 1: What is Electron? · Electron কী?
  - Day 2: Set up and run your first app · সেটআপ ও প্রথম অ্যাপ চালানো
  - Day 3: The app lifecycle · অ্যাপের জীবনচক্র
  - Day 4: BrowserWindow options · BrowserWindow অপশন
  - Day 5: The page: HTML, CSS and a CSP · পেজ: HTML, CSS ও CSP
  - Day 6: Renderer JavaScript and DevTools · রেন্ডারার JavaScript ও DevTools
  - Day 7: Project 1: counter app · প্রজেক্ট ১: কাউন্টার অ্যাপ
- **Week 2: Processes and IPC · প্রসেস ও IPC**
  - Day 8: Main, preload and renderer · মেইন, প্রিলোড ও রেন্ডারার
  - Day 9: Preload and contextBridge · প্রিলোড ও contextBridge
  - Day 10: IPC one-way: renderer to main · IPC একমুখী: রেন্ডারার থেকে মেইন
  - Day 11: IPC two-way: invoke and handle · IPC দ্বিমুখী: invoke ও handle
  - Day 12: IPC main to renderer · IPC মেইন থেকে রেন্ডারার
  - Day 13: IPC errors and validation · IPC ত্রুটি ও যাচাই
  - Day 14: Project 2: system monitor · প্রজেক্ট ২: সিস্টেম মনিটর
- **Week 3: Native desktop features · নেটিভ ডেস্কটপ ফিচার**
  - Day 15: Application and context menus · অ্যাপ ও কনটেক্সট মেনু
  - Day 16: Native dialogs · নেটিভ ডায়ালগ
  - Day 17: Reading and writing files · ফাইল পড়া ও লেখা
  - Day 18: Notifications · নোটিফিকেশন
  - Day 19: Tray icon and global shortcuts · ট্রে আইকন ও গ্লোবাল শর্টকাট
  - Day 20: Multiple windows · একাধিক উইন্ডো
  - Day 21: Project 3: notes editor · প্রজেক্ট ৩: নোট এডিটর
- **Week 4: Data, security and shipping · ডেটা, নিরাপত্তা ও প্রকাশ**
  - Day 22: Saving settings in userData · userData-তে সেটিংস সংরক্ষণ
  - Day 23: A local database with SQLite · SQLite দিয়ে লোকাল ডেটাবেস
  - Day 24: Security checklist · নিরাপত্তা চেকলিস্ট
  - Day 25: Debugging the main process · মেইন প্রসেস ডিবাগ করা
  - Day 26: Automated tests with Playwright · Playwright দিয়ে স্বয়ংক্রিয় টেস্ট
  - Day 27: Performance and memory · পারফরম্যান্স ও মেমরি
  - Day 28: Packaging with Electron Forge · Electron Forge দিয়ে প্যাকেজিং
- **Week 5: Release and capstone · রিলিজ ও চূড়ান্ত প্রজেক্ট**
  - Day 29: Icons, signing and auto-update · আইকন, সাইনিং ও অটো-আপডেট
  - Day 30: Capstone: Daily Notes app · চূড়ান্ত প্রজেক্ট: Daily Notes অ্যাপ
- Glossary · শব্দকোষ

---

## Week 1: Foundations · সপ্তাহ ১: ভিত্তি

What Electron is, how an app starts and stops, and how to build a window and its page.  
Electron কী, অ্যাপ কীভাবে চালু ও বন্ধ হয়, আর কীভাবে উইন্ডো ও তার পেজ বানাবেন।

*Days 1–7 · about 7 hours · দিন ১–৭ · প্রায় ৭ ঘণ্টা*

### Day 1: What is Electron? · দিন ১: Electron কী?

**Goal · লক্ষ্য:** Understand what Electron is made of and when to choose it.  
Electron কী দিয়ে তৈরি এবং কখন এটি বেছে নেবেন তা বুঝুন।

**Key points · মূল বিষয়**

- Electron = Chromium (to draw pages) + Node.js (to use the computer) + native APIs.  
  Electron = Chromium (পেজ দেখাতে) + Node.js (কম্পিউটার ব্যবহারে) + নেটিভ API।
- You write the UI exactly like a website, but it runs as a program with its own window, icon and installer.  
  UI লিখবেন ঠিক ওয়েবসাইটের মতো, কিন্তু চলবে নিজস্ব উইন্ডো, আইকন ও ইনস্টলারসহ একটি প্রোগ্রাম হিসেবে।
- Trade-off: one codebase for Windows, macOS and Linux, but bigger downloads and more memory than native apps.  
  সুবিধা-অসুবিধা: তিন OS-এ এক কোড, তবে নেটিভ অ্যাপের চেয়ে বড় ডাউনলোড ও বেশি মেমরি।

**Step by step · ধাপে ধাপে**

1. Install Node.js LTS from nodejs.org and restart your terminal.  
   nodejs.org থেকে Node.js LTS ইনস্টল করে টার্মিনাল আবার খুলুন।
2. Install VS Code; it is itself built with Electron.  
   VS Code ইনস্টল করুন; এটি নিজেই Electron দিয়ে তৈরি।
3. Run node -v and npm -v to check both work.  
   node -v ও npm -v চালিয়ে দুটো কাজ করে কিনা দেখুন।
4. Study the architecture picture at the top of this page until you can redraw it from memory.  
   পেজের উপরের আর্কিটেকচার ছবিটি এমনভাবে দেখুন যাতে মনে থেকে আঁকতে পারেন।

**Example 1 · উদাহরণ ১** (terminal)

```bash
# Check your tools (Node.js LTS is recommended)
node -v
npm -v

# Inside your project: which Electron is installed?
npx electron --version
```

**Example 2 · উদাহরণ ২** (main.js)  
What Electron adds: code that no website is allowed to run.  
Electron যা যোগ করে: এমন কোড যা কোনো ওয়েবসাইট চালাতে পারে না।

```js
// In a normal website this is impossible.
// In Electron's main process it just works.
const fs = require('node:fs');
const os = require('node:os');

fs.writeFileSync('hello.txt', 'Written by my desktop app on ' + os.hostname());
console.log('Free memory:', Math.round(os.freemem() / 1024 ** 2), 'MB');
```

**Flow · ফ্লো:** What happens when you run an Electron app. · Electron অ্যাপ চালালে যা ঘটে।

```text
[tool] npm start (কমান্ড)
   ↓
[OS / disk] electron binary (বাইনারি চালু)
   ↓
[main] main.js (Node.js চলে)
   ↓
[renderer] index.html (Chromium আঁকে)
   ↓
[user] window appears (উইন্ডো দেখা যায়)
```

> **Diagram:** Electron bundles a browser engine and Node.js into one program, so web code gets desktop powers.  
> Electron একটি ব্রাউজার ইঞ্জিন ও Node.js একসাথে বান্ডেল করে, তাই ওয়েব কোড ডেস্কটপের ক্ষমতা পায়।

| Question · প্রশ্ন | Website · ওয়েবসাইট | Electron app | Native app · নেটিভ অ্যাপ |
| --- | --- | --- | --- |
| Language · ভাষা | HTML/CSS/JS | HTML/CSS/JS + Node | C#, Swift, C++… |
| Read/write local files · লোকাল ফাইল পড়া/লেখা | Limited · সীমিত | Yes · হ্যাঁ | Yes · হ্যাঁ |
| One codebase for 3 OSes · ৩ OS-এ এক কোড | Yes · হ্যাঁ | Yes · হ্যাঁ | Usually no · সাধারণত না |
| Installer size · ইনস্টলারের আকার | None · নেই | Large (ships Chromium) · বড় (Chromium সহ) | Small · ছোট |
| Known apps · পরিচিত অ্যাপ | — | VS Code, Slack, Discord | Notepad, Finder |

**Under the hood · ভেতরের কথা**

Each Electron release pins one exact Chromium, Node.js and V8. A new major version ships about every 8 weeks and only the latest three get security fixes, so plan to upgrade a few times a year.

প্রতিটি Electron রিলিজ নির্দিষ্ট একটি Chromium, Node.js ও V8 ভার্সন বেঁধে দেয়। প্রায় প্রতি ৮ সপ্তাহে নতুন মেজর ভার্সন আসে এবং শুধু সর্বশেষ তিনটি নিরাপত্তা আপডেট পায়, তাই বছরে কয়েকবার আপগ্রেডের পরিকল্পনা রাখুন।

**Try it · অনুশীলন:** Open VS Code, Slack or Discord and find its "About" window: they are all Electron apps. Write down three things your own app should do.  
VS Code, Slack বা Discord খুলে "About" দেখুন: সবগুলোই Electron অ্যাপ। আপনার অ্যাপ কী কী করবে তার তিনটি জিনিস লিখে রাখুন।

---

### Day 2: Set up and run your first app · দিন ২: সেটআপ ও প্রথম অ্যাপ চালানো

**Goal · লক্ষ্য:** Create a project from zero and open a window.  
শূন্য থেকে প্রজেক্ট বানিয়ে একটি উইন্ডো খুলুন।

**Key points · মূল বিষয়**

- npm init makes package.json; "main" tells Electron which file to start.  
  npm init দিয়ে package.json তৈরি হয়; "main" বলে দেয় Electron কোন ফাইল দিয়ে শুরু করবে।
- Install Electron as a devDependency: it is a tool for building, the packaged app carries its own copy.  
  Electron-কে devDependency হিসেবে ইনস্টল করুন: এটি বানানোর টুল, প্যাকেজ করা অ্যাপে নিজস্ব কপি থাকে।
- The chain is always the same: main.js loads index.html, which loads renderer.js.  
  ধারা সবসময় একই: main.js লোড করে index.html, সেটি লোড করে renderer.js।

**Step by step · ধাপে ধাপে**

1. Make a folder called hello-electron and open it in VS Code.  
   hello-electron নামে ফোল্ডার বানিয়ে VS Code-এ খুলুন।
2. Run npm init -y, then npm install --save-dev electron.  
   npm init -y, তারপর npm install --save-dev electron চালান।
3. Create main.js with a BrowserWindow that calls loadFile("index.html").  
   main.js বানান, যেখানে BrowserWindow loadFile("index.html") ডাকে।
4. Create index.html with an h1, add "start": "electron ." and run npm start.  
   h1 সহ index.html বানান, "start": "electron ." যোগ করে npm start চালান।

**Example 1 · উদাহরণ ১** (terminal + package.json)

```bash
mkdir my-electron-app && cd my-electron-app
npm init -y
npm install --save-dev electron

# package.json
{
  "name": "my-electron-app",
  "version": "1.0.0",
  "main": "main.js",
  "scripts": {
    "start": "electron ."
  }
}

# then
npm start
```

**Example 2 · উদাহরণ ২** (terminal + package.json)  
Auto-restart the app every time you save a file.  
ফাইল সেভ করলেই অ্যাপ নিজে থেকে রিস্টার্ট হবে।

```bash
npm install --save-dev electronmon

# package.json
"scripts": {
  "start": "electron .",
  "dev": "electronmon ."
}

# now edit main.js or index.html and watch it reload
npm run dev
```

**Flow · ফ্লো:** From an empty folder to a running window. · খালি ফোল্ডার থেকে চালু উইন্ডো।

```text
[tool] npm init -y (package.json)
   ↓
[tool] npm i -D electron (ইনস্টল)
   ↓
[OS / disk] "main": "main.js" (এন্ট্রি পয়েন্ট)
   ↓
[main] main.js (উইন্ডো তৈরি)
   ↓
[renderer] index.html (পেজ লোড)
```

**Under the hood · ভেতরের কথা**

The electron npm package is tiny: its install script downloads a prebuilt binary into node_modules/electron/dist. "electron ." starts that binary, which reads package.json and runs the file named in "main". If the download fails behind a firewall, set the ELECTRON_MIRROR environment variable.

electron npm প্যাকেজটি ছোট: এর install স্ক্রিপ্ট node_modules/electron/dist-এ তৈরি-করা বাইনারি ডাউনলোড করে। "electron ." সেই বাইনারি চালায়, যা package.json পড়ে "main"-এ লেখা ফাইল চালায়। ফায়ারওয়ালের কারণে ডাউনলোড ব্যর্থ হলে ELECTRON_MIRROR এনভায়রনমেন্ট ভ্যারিয়েবল দিন।

**Try it · অনুশীলন:** Change the window title in main.js to your own name and run npm start again.  
main.js-এ উইন্ডোর টাইটেল নিজের নামে বদলে আবার npm start চালান।

---

### Day 3: The app lifecycle · দিন ৩: অ্যাপের জীবনচক্র

**Goal · লক্ষ্য:** Make the app start and quit correctly on every OS.  
প্রতিটি OS-এ অ্যাপ সঠিকভাবে চালু ও বন্ধ করুন।

**Key points · মূল বিষয়**

- Nothing can open a window before app.whenReady() resolves.  
  app.whenReady() শেষ হওয়ার আগে কোনো উইন্ডো খোলা যায় না।
- On Windows and Linux, closing the last window should quit the app.  
  Windows ও Linux-এ শেষ উইন্ডো বন্ধ করলে অ্যাপ বন্ধ হওয়া উচিত।
- On macOS the app stays in the dock; clicking it fires "activate", so open a new window then.  
  macOS-এ অ্যাপ ডকে থাকে; ক্লিক করলে "activate" হয়, তখন নতুন উইন্ডো খুলুন।

**Step by step · ধাপে ধাপে**

1. Move window creation into a createWindow() function.  
   উইন্ডো তৈরি createWindow() ফাংশনে সরান।
2. Call it inside app.whenReady().then(...).  
   app.whenReady().then(...)-এর ভেতরে এটি ডাকুন।
3. Add the activate handler for macOS.  
   macOS-এর জন্য activate হ্যান্ডলার যোগ করুন।
4. Add window-all-closed and check that closing the window ends the process in the terminal.  
   window-all-closed যোগ করে দেখুন উইন্ডো বন্ধে টার্মিনালে প্রসেস শেষ হয় কিনা।
5. Add the single-instance lock and try starting the app twice.  
   single-instance lock যোগ করে দুবার অ্যাপ চালিয়ে দেখুন।

**Example 1 · উদাহরণ ১** (main.js)

```js
const { app, BrowserWindow } = require('electron');

function createWindow() {
  const win = new BrowserWindow({ width: 800, height: 600 });
  win.loadFile('index.html');
}

app.whenReady().then(() => {
  createWindow();

  // macOS: re-create a window when the dock icon is clicked
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// Windows & Linux: quit when every window is closed
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
```

**Example 2 · উদাহরণ ২** (main.js)  
Allow only one running copy; a second launch focuses the first.  
একটিই কপি চলবে; দ্বিতীয়বার চালালে প্রথমটি সামনে আসবে।

```js
let win = null;

if (!app.requestSingleInstanceLock()) {
  app.quit();                       // another copy is already running
} else {
  app.on('second-instance', () => {
    if (!win) return;
    if (win.isMinimized()) win.restore();
    win.focus();                    // bring the first copy forward
  });
  app.whenReady().then(() => {
    win = new BrowserWindow({ width: 800, height: 600 });
    win.loadFile('index.html');
  });
}
```

**Flow · ফ্লো:** The lifecycle as events: your code reacts, Electron decides when. · ইভেন্ট হিসেবে জীবনচক্র: Electron কখন তা ঠিক করে, আপনার কোড সাড়া দেয়।

```text
[main] app starts (শুরু)
   ↓
[main] whenReady() (প্রস্তুত)
   ↓
[main] createWindow() (উইন্ডো)
   ↓
[user] closes window (বন্ধ করে)
   ↓
[main] window-all-closed (quit() বা থাকা)
```

> **Diagram:** The same three events run every Electron app; only macOS keeps the app alive with no window open.  
> প্রতিটি Electron অ্যাপ এই তিনটি ইভেন্টে চলে; শুধু macOS-এ উইন্ডো না থাকলেও অ্যাপ চালু থাকে।

**Under the hood · ভেতরের কথা**

Some work must happen before ready, such as registering custom protocols. A very common addition is app.requestSingleInstanceLock(): if it returns false, another copy is already running, so quit and let the first copy focus its window in its "second-instance" event.

কিছু কাজ ready-র আগেই করতে হয়, যেমন কাস্টম প্রোটোকল রেজিস্টার। খুব প্রচলিত সংযোজন app.requestSingleInstanceLock(): false দিলে বুঝবেন আরেকটি কপি চলছে, তাই বন্ধ করুন এবং প্রথম কপি "second-instance" ইভেন্টে নিজের উইন্ডো সামনে আনবে।

**Try it · অনুশীলন:** Add these two handlers to your main.js. Add console.log in each and watch the terminal as you close the window.  
এই দুটি হ্যান্ডলার আপনার main.js-এ যোগ করুন। প্রতিটিতে console.log দিয়ে উইন্ডো বন্ধ করার সময় টার্মিনাল দেখুন।

---

### Day 4: BrowserWindow options · দিন ৪: BrowserWindow অপশন

**Goal · লক্ষ্য:** Control size, look and startup of your window.  
উইন্ডোর আকার, চেহারা ও শুরু নিয়ন্ত্রণ করুন।

**Key points · মূল বিষয়**

- Every option is a key in the object you pass to new BrowserWindow().  
  প্রতিটি অপশন new BrowserWindow()-এ দেওয়া অবজেক্টের একটি key।
- show:false + ready-to-show stops the white flash while the page loads.  
  show:false + ready-to-show পেজ লোডের সময় সাদা ঝলক থামায়।
- Keep the window in a variable if other code needs it later.  
  পরে অন্য কোডে লাগলে উইন্ডোটি একটি ভ্যারিয়েবলে রাখুন।

**Step by step · ধাপে ধাপে**

1. Copy the day 4 code into createWindow().  
   দিন ৪-এর কোড createWindow()-এ কপি করুন।
2. Set backgroundColor to the same colour as your page body.  
   backgroundColor পেজের body-র রঙের সমান দিন।
3. Try each option from the table one at a time and observe it.  
   টেবিলের প্রতিটি অপশন একটি একটি করে চালিয়ে দেখুন।
4. Add the bounds example, move and resize the window, restart and check.  
   bounds উদাহরণ যোগ করে উইন্ডো সরান ও আকার বদলান, রিস্টার্ট করে দেখুন।

**Example 1 · উদাহরণ ১** (main.js)

```js
const win = new BrowserWindow({
  width: 1000,
  height: 700,
  minWidth: 600,
  minHeight: 400,
  title: 'My App',
  backgroundColor: '#ffffff',
  show: false,            // wait until the page is painted
  autoHideMenuBar: true
});

win.once('ready-to-show', () => win.show());
win.loadFile('index.html');
```

**Example 2 · উদাহরণ ২** (main.js)  
Reopen the window at the same size and position as last time.  
গতবারের আকার ও জায়গাতেই উইন্ডো আবার খুলুন।

```js
const fs = require('node:fs');
const path = require('node:path');

function loadBounds(file) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); }
  catch { return { width: 1000, height: 700 }; }
}

app.whenReady().then(() => {
  const boundsFile = path.join(app.getPath('userData'), 'bounds.json');
  const win = new BrowserWindow({ ...loadBounds(boundsFile), show: false });
  win.once('ready-to-show', () => win.show());
  win.on('close', () => fs.writeFileSync(boundsFile, JSON.stringify(win.getBounds())));
  win.loadFile('index.html');
});
```

**Flow · ফ্লো:** Why show:false removes the white flash. · show:false কেন সাদা ঝলক দূর করে।

```text
[main] new BrowserWindow (show: false)
   ↓
[renderer] loadFile() (পেজ লোড)
   ↓
[renderer] first paint (আঁকা শেষ)
   ↓
[main] ready-to-show (ইভেন্ট)
   ↓
[user] win.show() (তৈরি অবস্থায় দেখা)
```

| Option · অপশন | Example · উদাহরণ | What it does · কাজ |
| --- | --- | --- |
| `width / height` | `1000, 700` | Starting size in pixels · শুরুর আকার (পিক্সেল) |
| `minWidth / minHeight` | `600, 400` | User cannot shrink below this · এর চেয়ে ছোট করা যাবে না |
| `show` | `false` | Hide until ready-to-show, avoids a white flash · প্রস্তুত না হওয়া পর্যন্ত লুকানো, সাদা ঝলক এড়ায় |
| `backgroundColor` | `'#ffffff'` | Colour painted before your page loads · পেজ লোডের আগের রং |
| `frame` | `false` | Removes the OS title bar (custom chrome) · OS-এর টাইটেল বার সরায় |
| `resizable` | `false` | Locks the size · আকার লক করে |
| `autoHideMenuBar` | `true` | Menu shows only when Alt is pressed (Win/Linux) · Alt চাপলে মেনু দেখায় (Win/Linux) |
| `webPreferences.preload` | `path.join(__dirname,'preload.js')` | Script that bridges main and renderer (day 9) · মেইন-রেন্ডারার সেতু স্ক্রিপ্ট (দিন ৯) |

**Under the hood · ভেতরের কথা**

A BrowserWindow is the native OS frame; win.webContents is the web page inside it. "close" fires first and can be cancelled with event.preventDefault(); "closed" means it is gone, and using win after that throws. Save win.getBounds() on close to reopen at the same size and place.

BrowserWindow হলো OS-এর নেটিভ ফ্রেম; win.webContents তার ভেতরের ওয়েব পেজ। আগে "close" হয় এবং event.preventDefault() দিয়ে বাতিল করা যায়; "closed" মানে উইন্ডো শেষ, এরপর win ব্যবহার করলে ত্রুটি হয়। বন্ধের সময় win.getBounds() সেভ করলে পরেরবার একই আকার ও জায়গায় খুলবে।

**Try it · অনুশীলন:** Make a window that cannot be resized and has a dark background colour. Then try frame:false and see what disappears.  
রিসাইজ করা যায় না এমন একটি উইন্ডো বানান, গাঢ় ব্যাকগ্রাউন্ডসহ। তারপর frame:false দিয়ে দেখুন কী হারিয়ে যায়।

---

### Day 5: The page: HTML, CSS and a CSP · দিন ৫: পেজ: HTML, CSS ও CSP

**Goal · লক্ষ্য:** Build a proper page with styles and a security policy.  
স্টাইল ও নিরাপত্তা নীতিসহ সঠিক পেজ বানান।

**Key points · মূল বিষয়**

- Always add meta charset UTF-8, otherwise Bangla text can show as broken characters. It is the most common beginner bug.  
  সবসময় meta charset UTF-8 দিন, নইলে বাংলা লেখা ভেঙে দেখাতে পারে। এটি নতুনদের সবচেয়ে সাধারণ ভুল।
- The Content-Security-Policy meta tag allows only your own files to run; DevTools warns you until it is there.  
  Content-Security-Policy মেটা ট্যাগ শুধু আপনার নিজের ফাইল চালাতে দেয়; না থাকলে DevTools সতর্ক করে।
- Put CSS in styles.css and link it, exactly like a website.  
  CSS রাখুন styles.css-এ এবং লিংক করুন, ঠিক ওয়েবসাইটের মতো।

**Step by step · ধাপে ধাপে**

1. Add meta charset and the CSP meta tag to index.html.  
   index.html-এ meta charset ও CSP meta ট্যাগ দিন।
2. Create styles.css and link it in the head.  
   styles.css বানিয়ে head-এ লিংক করুন।
3. Write some Bangla text and confirm it displays correctly.  
   কিছু বাংলা লেখা দিয়ে ঠিকমতো দেখায় কিনা নিশ্চিত করুন।
4. Add an inline onclick="" to a button, open DevTools and read the CSP error, then remove it.  
   একটি বাটনে ইনলাইন onclick="" দিন, DevTools-এ CSP ত্রুটি পড়ুন, তারপর সরিয়ে দিন।
5. Switch your OS to dark mode and watch the page follow.  
   OS-কে ডার্ক মোডে নিয়ে দেখুন পেজ বদলায় কিনা।

**Example 1 · উদাহরণ ১** (index.html)

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta http-equiv="Content-Security-Policy"
        content="default-src 'self'; script-src 'self'">
  <link rel="stylesheet" href="styles.css">
  <title>My Desktop App</title>
</head>
<body>
  <h1>Welcome to Electron!</h1>
  <p id="message">এটি আমার প্রথম Desktop App.</p>
  <button id="btn">Click Me</button>
  <script src="renderer.js"></script>
</body>
</html>
```

**Example 2 · উদাহরণ ২** (styles.css)  
A stylesheet that follows the system light or dark theme automatically.  
এমন স্টাইলশিট যা সিস্টেমের লাইট বা ডার্ক থিম নিজে অনুসরণ করে।

```css
:root {
  color-scheme: light dark;
  font-family: system-ui, 'Hind Siliguri', sans-serif;
}
body { margin: 0; padding: 24px; background: Canvas; color: CanvasText; }
button {
  padding: 10px 18px; border: 0; border-radius: 8px;
  background: #00463c; color: #fff; font-size: 16px; cursor: pointer;
}
button:hover { background: #006b5b; }
@media (prefers-color-scheme: dark) {
  button { background: #8fdcc3; color: #00302a; }
}
```

**Flow · ফ্লো:** What the renderer does with your page, in order. · রেন্ডারার আপনার পেজ নিয়ে ক্রমানুসারে যা করে।

```text
[main] loadFile() (file://)
   ↓
[renderer] parse HTML (HTML পড়ে)
   ↓
[renderer] apply CSP (নীতি প্রয়োগ)
   ↓
[renderer] styles.css (স্টাইল)
   ↓
[renderer] renderer.js (স্ক্রিপ্ট চলে)
```

**Under the hood · ভেতরের কথা**

loadFile serves your page from file://. A CSP of script-src 'self' also blocks inline scripts and onclick="…" attributes; that is why every lesson attaches events with addEventListener in a separate file. It looks strict, but it stops injected text from ever running as code.

loadFile আপনার পেজ file:// থেকে দেখায়। script-src 'self' CSP ইনলাইন স্ক্রিপ্ট ও onclick="…" অ্যাট্রিবিউটও আটকায়; তাই প্রতিটি পাঠে আলাদা ফাইলে addEventListener দিয়ে ইভেন্ট যুক্ত করা হয়। কড়া মনে হলেও এতে ঢুকিয়ে দেওয়া লেখা কখনো কোড হিসেবে চলতে পারে না।

**Try it · অনুশীলন:** Add the two meta tags to your index.html and create styles.css with a font, colours and a styled button.  
আপনার index.html-এ দুটি meta ট্যাগ যোগ করুন এবং ফন্ট, রং ও বাটন স্টাইলসহ styles.css বানান।

---

### Day 6: Renderer JavaScript and DevTools · দিন ৬: রেন্ডারার JavaScript ও DevTools

**Goal · লক্ষ্য:** Make the page interactive and learn to debug it.  
পেজকে ইন্টারঅ্যাকটিভ করুন ও ডিবাগ শিখুন।

**Key points · মূল বিষয়**

- renderer.js is normal browser JavaScript: document, events, fetch, localStorage.  
  renderer.js সাধারণ ব্রাউজার JavaScript: document, events, fetch, localStorage।
- Open DevTools with Ctrl+Shift+I (Cmd+Option+I on Mac), or from code while developing.  
  Ctrl+Shift+I (Mac-এ Cmd+Option+I) দিয়ে বা কোড থেকে DevTools খুলুন।
- Use textContent rather than innerText or innerHTML to show user input safely.  
  ব্যবহারকারীর ইনপুট নিরাপদে দেখাতে innerHTML-এর বদলে textContent ব্যবহার করুন।

**Step by step · ধাপে ধাপে**

1. Add an input with id="task", a button with id="add" and an empty ul with id="list".  
   id="task" ইনপুট, id="add" বাটন ও id="list" খালি ul যোগ করুন।
2. Paste the example into renderer.js.  
   উদাহরণটি renderer.js-এ পেস্ট করুন।
3. Add .done { text-decoration: line-through } to styles.css.  
   styles.css-এ .done { text-decoration: line-through } দিন।
4. Open DevTools, set a breakpoint in addTask and step through it.  
   DevTools খুলে addTask-এ breakpoint দিয়ে ধাপে ধাপে চালান।

**Example 1 · উদাহরণ ১** (main.js + renderer.js)

```js
// main.js — open DevTools while developing
win.webContents.openDevTools();

// renderer.js
const input = document.getElementById('name');
const out = document.getElementById('out');

document.getElementById('greet').addEventListener('click', () => {
  out.textContent = 'Hello, ' + input.value + '!';
});

console.log('Renderer is running'); // shows in DevTools, not the terminal
```

**Example 2 · উদাহরণ ২** (renderer.js)  
A small to-do list: add items, click to mark done.  
ছোট টু-ডু তালিকা: আইটেম যোগ করুন, ক্লিকে সম্পন্ন চিহ্ন দিন।

```js
const list = document.getElementById('list');
const input = document.getElementById('task');

function addTask() {
  const text = input.value.trim();
  if (!text) return;
  const li = document.createElement('li');
  li.textContent = text;                       // safe: never innerHTML
  li.addEventListener('click', () => li.classList.toggle('done'));
  list.append(li);
  input.value = '';
  input.focus();
}

document.getElementById('add').addEventListener('click', addTask);
input.addEventListener('keydown', (e) => { if (e.key === 'Enter') addTask(); });
```

**Flow · ফ্লো:** Every interaction is the same loop: event, handler, DOM update. · প্রতিটি ইন্টারঅ্যাকশন একই চক্র: ইভেন্ট, হ্যান্ডলার, DOM আপডেট।

```text
[user] clicks button (ক্লিক)
   ↓
[renderer] click event (ইভেন্ট)
   ↓
[renderer] handler runs (হ্যান্ডলার)
   ↓
[renderer] textContent = (DOM বদল)
   ↓
[user] sees result (ফল দেখে)
```

**Under the hood · ভেতরের কথা**

Each renderer has its own JavaScript event loop. A long loop in one window freezes only that window, not the others. DevTools Performance shows exactly which function took the time; the Memory tab finds leaks such as listeners you never removed.

প্রতিটি রেন্ডারারের নিজস্ব JavaScript ইভেন্ট লুপ আছে। এক উইন্ডোর দীর্ঘ লুপ শুধু সেই উইন্ডো জমায়, অন্যগুলো নয়। DevTools Performance দেখায় কোন ফাংশনে সময় গেছে; Memory ট্যাব লিক খুঁজে দেয়, যেমন কখনো না সরানো listener।

**Try it · অনুশীলন:** Add a text box and a Greet button. Put a breakpoint inside the click handler in the DevTools Sources tab.  
একটি টেক্সট বক্স ও Greet বাটন যোগ করুন। DevTools-এর Sources ট্যাবে ক্লিক হ্যান্ডলারে breakpoint দিন।

---

### Day 7: Project 1: counter app · দিন ৭: প্রজেক্ট ১: কাউন্টার অ্যাপ

**Goal · লক্ষ্য:** Use week 1 together in one small app that remembers its count.  
সপ্তাহ ১-এর সব শিখন একটি ছোট অ্যাপে, যা গণনা মনে রাখে।

**Key points · মূল বিষয়**

- Window from day 4, page and CSP from day 5, DOM events from day 6.  
  দিন ৪-এর উইন্ডো, দিন ৫-এর পেজ ও CSP, দিন ৬-এর DOM ইভেন্ট।
- localStorage keeps the number between restarts; it lives in the userData folder.  
  localStorage রিস্টার্টের পরও সংখ্যা রাখে; এটি userData ফোল্ডারে থাকে।
- Review: can you explain each line of main.js to a friend?  
  পুনরালোচনা: main.js-এর প্রতিটি লাইন কি বন্ধুকে বুঝিয়ে বলতে পারবেন?

**Step by step · ধাপে ধাপে**

1. Start a new project from day 2's steps and name it counter-app.  
   দিন ২-এর ধাপে counter-app নামে নতুন প্রজেক্ট শুরু করুন।
2. Build the window (day 4) with a fixed size of 360×420 and resizable:false.  
   ৩৬০×৪২০ স্থির আকার ও resizable:false দিয়ে উইন্ডো বানান (দিন ৪)।
3. Write the HTML, CSS with a large number, and the renderer code.  
   HTML, বড় সংখ্যার CSS ও রেন্ডারার কোড লিখুন।
4. Add keyboard shortcuts, restart and confirm the count is remembered.  
   কীবোর্ড শর্টকাট যোগ করে রিস্টার্ট করুন, সংখ্যা মনে থাকে কিনা দেখুন।

**Example 1 · উদাহরণ ১** (renderer.js)

```js
let count = Number(localStorage.getItem('count')) || 0;
const view = document.getElementById('count');

function render() { view.textContent = count; }
function save() { localStorage.setItem('count', count); render(); }

document.getElementById('plus').onclick = () => { count++; save(); };
document.getElementById('minus').onclick = () => { count--; save(); };
document.getElementById('reset').onclick = () => { count = 0; save(); };

render();
```

**Example 2 · উদাহরণ ২** (index.html + renderer.js)  
The markup, plus keyboard shortcuts for + and −.  
মার্কআপ, সাথে + ও − এর কীবোর্ড শর্টকাট।

```js
<main class="counter">
  <h1 id="count">0</h1>
  <button id="minus">−</button>
  <button id="reset">Reset</button>
  <button id="plus">+</button>
</main>

// renderer.js — keyboard support
document.addEventListener('keydown', (e) => {
  if (e.key === '+' || e.key === 'ArrowUp') document.getElementById('plus').click();
  if (e.key === '-' || e.key === 'ArrowDown') document.getElementById('minus').click();
  if (e.key === '0') document.getElementById('reset').click();
});
```

**Flow · ফ্লো:** Where the counter's number goes when you click. · ক্লিক করলে কাউন্টারের সংখ্যা কোথায় যায়।

```text
[user] click + (ক্লিক)
   ↓
[renderer] count++ (বাড়ে)
   ↓
[renderer] localStorage (setItem)
   ↓
[OS / disk] userData folder (ডিস্কে সেভ)
   ↓
[renderer] render() (স্ক্রিনে)
```

**Under the hood · ভেতরের কথা**

localStorage is saved per origin inside userData (a "Local Storage" folder). It is synchronous and text-only, so it suits small values like a counter or a theme. For notes or anything large, use files (day 17) or SQLite (day 23).

localStorage প্রতিটি origin-এর জন্য userData-র ভেতরে ("Local Storage" ফোল্ডারে) সেভ হয়। এটি synchronous ও শুধু টেক্সট রাখে, তাই কাউন্টার বা থিমের মতো ছোট মানের জন্য উপযুক্ত। নোট বা বড় কিছুর জন্য ফাইল (দিন ১৭) বা SQLite (দিন ২৩) ব্যবহার করুন।

**Try it · অনুশীলন:** Finish the counter with +, − and Reset buttons, style it, close the app and confirm the number is still there.  
+, − ও Reset বাটনসহ কাউন্টার শেষ করুন, স্টাইল দিন, অ্যাপ বন্ধ করে দেখুন সংখ্যা থেকে গেছে কিনা।

#### Complete source code: counter-app · সম্পূর্ণ সোর্স কোড

Make a folder called counter-app, create these five files, then run npm install and npm start.  
counter-app নামে ফোল্ডার বানিয়ে এই পাঁচটি ফাইল তৈরি করুন, তারপর npm install ও npm start চালান।

`counter-app/package.json`

```json
{
  "name": "counter-app",
  "version": "1.0.0",
  "description": "Project 1 of Electron in 30 days: a counter that remembers its value",
  "main": "main.js",
  "scripts": {
    "start": "electron ."
  },
  "devDependencies": {
    "electron": "^45.7.0"
  }
}
```

`counter-app/main.js`

```js
const { app, BrowserWindow } = require('electron');
const path = require('node:path');

function createWindow() {
  const win = new BrowserWindow({
    width: 360,
    height: 460,
    resizable: false,
    show: false,                 // show only after the first paint
    backgroundColor: '#00463c',  // same colour as the page
    title: 'Counter',
    autoHideMenuBar: true
  });

  win.once('ready-to-show', () => win.show());
  win.loadFile(path.join(__dirname, 'index.html'));
}

app.whenReady().then(() => {
  createWindow();

  // macOS: re-create a window when the dock icon is clicked
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// Windows & Linux: quit when every window is closed
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
```

`counter-app/index.html`

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta http-equiv="Content-Security-Policy"
        content="default-src 'self'; script-src 'self'; style-src 'self'">
  <link rel="stylesheet" href="styles.css">
  <title>Counter</title>
</head>
<body>
  <main class="counter">
    <p class="label">Count · গণনা</p>
    <h1 id="count">0</h1>
    <div class="row">
      <button id="minus" aria-label="Minus">−</button>
      <button id="reset">Reset</button>
      <button id="plus" aria-label="Plus">+</button>
    </div>
    <p class="hint">Keys: ↑ ↓ 0</p>
  </main>
  <script src="renderer.js"></script>
</body>
</html>
```

`counter-app/styles.css`

```css
* { box-sizing: border-box; }

body {
  margin: 0;
  height: 100vh;
  display: grid;
  place-items: center;
  background: #00463c;
  color: #fff;
  font-family: system-ui, 'Hind Siliguri', sans-serif;
  user-select: none;
}

.counter { text-align: center; }
.label { margin: 0; opacity: .8; }

#count {
  font-size: 96px;
  margin: 8px 0 24px;
  font-variant-numeric: tabular-nums;
}

.row { display: flex; gap: 10px; justify-content: center; }

button {
  min-width: 64px;
  height: 52px;
  border: 0;
  border-radius: 12px;
  font-size: 22px;
  background: #e6f5c8;
  color: #00463c;
  cursor: pointer;
}
button:hover { background: #fff; }

#reset {
  font-size: 16px;
  background: transparent;
  color: #fff;
  border: 1px solid #ffffff66;
}

.hint { opacity: .6; font-size: 13px; margin-top: 20px; }
```

`counter-app/renderer.js`

```js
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
```

---

### Week 1 quiz · সপ্তাহ ১ কুইজ

1. Which file does "electron ." start? · "electron ." কোন ফাইল চালু করে?
   - a) index.html
   - b) The file in package.json "main" · package.json-এর "main"-এ লেখা ফাইল
   - c) renderer.js

   **Answer · উত্তর:** b) Electron reads package.json and runs "main"; that script then loads the HTML. · Electron package.json পড়ে "main" চালায়; সেই স্ক্রিপ্ট তারপর HTML লোড করে।

2. Why create the window with show:false and wait for ready-to-show? · show:false দিয়ে উইন্ডো বানিয়ে ready-to-show-এর অপেক্ষা কেন?
   - a) To hide it from the taskbar · টাস্কবার থেকে লুকাতে
   - b) To avoid a white flash before the page paints · পেজ আঁকার আগে সাদা ঝলক এড়াতে
   - c) To use less CPU · কম CPU ব্যবহারে

   **Answer · উত্তর:** b) The window appears only once the page has been painted. · পেজ আঁকা শেষ হলে তবেই উইন্ডো দেখা যায়।

3. On macOS, closing the last window usually… · macOS-এ শেষ উইন্ডো বন্ধ করলে সাধারণত…
   - a) quits the app · অ্যাপ বন্ধ হয়
   - b) keeps the app running in the dock · অ্যাপ ডকে চালু থাকে
   - c) crashes the app · অ্যাপ ক্র্যাশ করে

   **Answer · উত্তর:** b) That is why the lifecycle code checks process.platform !== "darwin". · তাই জীবনচক্রের কোড process.platform !== "darwin" যাচাই করে।

---

## Week 2: Processes and IPC · সপ্তাহ ২: প্রসেস ও IPC

The most important week: why the app is split into processes and how they talk safely.  
সবচেয়ে গুরুত্বপূর্ণ সপ্তাহ: অ্যাপ কেন কয়েকটি প্রসেসে ভাগ এবং তারা কীভাবে নিরাপদে কথা বলে।

*Days 8–14 · about 10 hours · দিন ৮–১৪ · প্রায় ১০ ঘণ্টা*

### Day 8: Main, preload and renderer · দিন ৮: মেইন, প্রিলোড ও রেন্ডারার

**Goal · লক্ষ্য:** Know which code runs where, and why.  
কোন কোড কোথায় চলে এবং কেন, তা জানুন।

**Key points · মূল বিষয়**

- The main process is Node.js: one per app, no DOM, logs to the terminal.  
  মেইন প্রসেস Node.js: অ্যাপে একটি, DOM নেই, টার্মিনালে লগ।
- Each window gets its own renderer process: web page, no Node.js, logs to DevTools.  
  প্রতিটি উইন্ডোর নিজস্ব রেন্ডারার প্রসেস: ওয়েব পেজ, Node.js নেই, DevTools-এ লগ।
- If a renderer crashes, the others and main keep running.  
  একটি রেন্ডারার ক্র্যাশ করলেও অন্যগুলো ও মেইন চলতে থাকে।

**Step by step · ধাপে ধাপে**

1. Print the three versions from main and find them in the terminal.  
   মেইন থেকে তিনটি ভার্সন প্রিন্ট করে টার্মিনালে খুঁজুন।
2. Open Task Manager and count the Electron processes for one window.  
   Task Manager খুলে এক উইন্ডোর জন্য কয়টি Electron প্রসেস গুনুন।
3. Add the crash handler and the test timer; watch the page reload.  
   ক্র্যাশ হ্যান্ডলার ও টেস্ট টাইমার যোগ করে পেজ reload হতে দেখুন।
4. Remove the test timer when you are done.  
   শেষে টেস্ট টাইমারটি সরিয়ে দিন।

**Example 1 · উদাহরণ ১** (main.js)

```js
// main.js — Node.js world (prints in the terminal)
console.log('Electron', process.versions.electron);
console.log('Node', process.versions.node);
console.log('Chrome', process.versions.chrome);

// renderer.js — try this and read the error in DevTools:
// require('fs');   // ReferenceError: require is not defined
```

**Example 2 · উদাহরণ ২** (main.js)  
Recover from a renderer crash, and cause one on purpose to test it.  
রেন্ডারার ক্র্যাশ থেকে ফিরে আসুন, আর পরীক্ষার জন্য ইচ্ছা করে একটি ঘটান।

```js
win.webContents.on('render-process-gone', (_event, details) => {
  console.log('Renderer gone:', details.reason);   // 'crashed', 'oom', 'killed'...
  if (details.reason !== 'clean-exit') win.reload();
});

// test it: crash the page 5 seconds after start
setTimeout(() => win.webContents.forcefullyCrashRenderer(), 5000);
```

**Flow · ফ্লো:** Process isolation in action: a crashed page is reloaded, the app survives. · প্রসেস আলাদা থাকার সুফল: ক্র্যাশ করা পেজ reload হয়, অ্যাপ টিকে থাকে।

```text
[renderer] renderer crashes (ক্র্যাশ)
   ↓
[main] render-process-gone (ইভেন্ট)
   ↓
[main] log reason (কারণ লগ)
   ↓
[main] win.reload() (আবার লোড)
   ↓
[renderer] page is back (পেজ ফিরে আসে)
```

|   | Main process · মেইন প্রসেস | Preload | Renderer · রেন্ডারার |
| --- | --- | --- | --- |
| File · ফাইল | `main.js` | `preload.js` | `renderer.js` |
| How many · কতটি | Exactly one · ঠিক একটি | One per window · প্রতি উইন্ডোতে একটি | One per window · প্রতি উইন্ডোতে একটি |
| Node.js (`fs`, `os`) | Full · সম্পূর্ণ | Only electron, events, timers, url (sandboxed) · শুধু electron, events, timers, url (স্যান্ডবক্স) | None · নেই |
| DOM / `document` | No · না | Yes · হ্যাঁ | Yes · হ্যাঁ |
| console.log appears in · console.log দেখা যায় | Terminal · টার্মিনালে | DevTools | DevTools |
| Typical job · সাধারণ কাজ | Windows, menus, files, OS · উইন্ডো, মেনু, ফাইল, OS | Expose a small safe API · ছোট নিরাপদ API দেয় | Draw the UI, handle clicks · UI দেখায়, ক্লিক সামলায় |

**Under the hood · ভেতরের কথা**

Electron inherits Chromium's multi-process design: internally the main process is called the "browser" process, and process.type returns "browser" there and "renderer" in pages. Splitting work into processes means one crash or one slow page cannot take the whole app down.

Electron Chromium-এর মাল্টি-প্রসেস নকশা পেয়েছে: ভেতরে মেইন প্রসেসকে "browser" প্রসেস বলা হয়, সেখানে process.type দেয় "browser" আর পেজে "renderer"। কাজ আলাদা প্রসেসে ভাগ করায় একটি ক্র্যাশ বা ধীর পেজ পুরো অ্যাপ বন্ধ করতে পারে না।

**Try it · অনুশীলন:** Try require("fs") in renderer.js and read the error. Write one sentence on why that is a good thing.  
renderer.js-এ require("fs") চালিয়ে ত্রুটিটি পড়ুন। এটা কেন ভালো, তা এক বাক্যে লিখুন।

---

### Day 9: Preload and contextBridge · দিন ৯: প্রিলোড ও contextBridge

**Goal · লক্ষ্য:** Give the page a small, safe API from a preload script.  
প্রিলোড স্ক্রিপ্ট থেকে পেজকে ছোট, নিরাপদ API দিন।

**Key points · মূল বিষয়**

- The preload runs before the page, with access to both the DOM and a few Electron modules.  
  প্রিলোড পেজের আগে চলে, DOM ও কিছু Electron মডিউল দুটোই পায়।
- contextBridge.exposeInMainWorld puts an object on window that the page can call.  
  contextBridge.exposeInMainWorld window-এ একটি অবজেক্ট দেয়, যা পেজ কল করতে পারে।
- Expose functions, never whole modules.  
  শুধু ফাংশন দিন, পুরো মডিউল কখনো নয়।

**Step by step · ধাপে ধাপে**

1. Create preload.js next to main.js.  
   main.js-এর পাশে preload.js বানান।
2. Add webPreferences.preload with path.join(__dirname, "preload.js").  
   path.join(__dirname, "preload.js") দিয়ে webPreferences.preload দিন।
3. Expose versions and show them on the page.  
   versions দিয়ে পেজে দেখান।
4. In DevTools, try window.require: it is undefined. Only your bridge is there.  
   DevTools-এ window.require লিখুন: undefined। শুধু আপনার সেতু আছে।

**Example 1 · উদাহরণ ১** (main.js + preload.js + renderer.js)

```js
// main.js
const path = require('node:path');
const win = new BrowserWindow({
  width: 800, height: 600,
  webPreferences: { preload: path.join(__dirname, 'preload.js') }
});

// preload.js
const { contextBridge } = require('electron');
contextBridge.exposeInMainWorld('versions', {
  node: () => process.versions.node,
  chrome: () => process.versions.chrome,
  electron: () => process.versions.electron
});

// renderer.js
document.getElementById('info').textContent =
  'Electron ' + window.versions.electron() + ' · Node ' + window.versions.node();
```

**Example 2 · উদাহরণ ২** (preload.js + renderer.js)  
Expose plain values too, and use them to adapt the UI per OS.  
সাধারণ মানও দিন, এবং OS অনুযায়ী UI বদলাতে ব্যবহার করুন।

```js
// preload.js
const { contextBridge } = require('electron');
contextBridge.exposeInMainWorld('platform', {
  os: process.platform,            // 'win32' | 'darwin' | 'linux'
  arch: process.arch,
  versions: { ...process.versions }
});

// renderer.js
document.body.classList.add('os-' + window.platform.os);
// styles.css: .os-darwin header { padding-left: 80px }  /* room for Mac buttons */
```

**Flow · ফ্লো:** The preload runs first and leaves a safe API on window. · প্রিলোড আগে চলে এবং window-এ একটি নিরাপদ API রেখে যায়।

```text
[main] create window (preload পাথ)
   ↓
[preload] preload.js runs (আগে চলে)
   ↓
[preload] exposeInMainWorld (API দেয়)
   ↓
[renderer] page loads (পেজ লোড)
   ↓
[renderer] window.versions (ব্যবহার)
```

**Under the hood · ভেতরের কথা**

With context isolation, the preload runs in a separate JavaScript "world": it shares the DOM with the page but not its globals. contextBridge copies values across and wraps functions in proxies, so class instances arrive as plain objects without their methods.

context isolation থাকলে প্রিলোড আলাদা JavaScript "world"-এ চলে: পেজের সাথে DOM ভাগ করে, কিন্তু গ্লোবাল ভ্যারিয়েবল নয়। contextBridge মান কপি করে পাঠায় এবং ফাংশনকে proxy দিয়ে মোড়ে, তাই ক্লাসের অবজেক্ট মেথড ছাড়া সাধারণ অবজেক্ট হয়ে পৌঁছায়।

**Try it · অনুশীলন:** Create preload.js, show the three versions on your page, then type window.versions in the DevTools console.  
preload.js বানান, পেজে তিনটি ভার্সন দেখান, তারপর DevTools কনসোলে window.versions লিখে দেখুন।

---

### Day 10: IPC one-way: renderer to main · দিন ১০: IPC একমুখী: রেন্ডারার থেকে মেইন

**Goal · লক্ষ্য:** Send a command from a button click to the main process.  
বাটন ক্লিক থেকে মেইন প্রসেসে আদেশ পাঠান।

**Key points · মূল বিষয়**

- IPC = inter-process communication: named messages on channels.  
  IPC = ইন্টার-প্রসেস কমিউনিকেশন: চ্যানেলে নামযুক্ত বার্তা।
- ipcRenderer.send fires and forgets; ipcMain.on receives it.  
  ipcRenderer.send পাঠিয়ে ভুলে যায়; ipcMain.on তা গ্রহণ করে।
- event.sender tells main which window sent the message.  
  event.sender বলে দেয় কোন উইন্ডো বার্তা পাঠিয়েছে।

**Step by step · ধাপে ধাপে**

1. Add ipcRenderer to the preload and expose setTitle.  
   প্রিলোডে ipcRenderer যোগ করে setTitle দিন।
2. Register ipcMain.on("set-title") in main.  
   মেইনে ipcMain.on("set-title") রেজিস্টার করুন।
3. Wire a text box and button in the page.  
   পেজে একটি টেক্সট বক্স ও বাটন যুক্ত করুন।
4. Bonus: set frame:false, build your own title bar with the example.  
   বোনাস: frame:false দিয়ে উদাহরণ থেকে নিজের টাইটেল বার বানান।

**Example 1 · উদাহরণ ১** (preload.js + main.js + renderer.js)

```js
// preload.js
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('api', {
  setTitle: (title) => ipcRenderer.send('set-title', title)
});

// main.js
const { ipcMain, BrowserWindow } = require('electron');
ipcMain.on('set-title', (event, title) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  win.setTitle(String(title).slice(0, 100));
});

// renderer.js
document.getElementById('save').onclick = () => {
  window.api.setTitle(document.getElementById('title').value);
};
```

**Example 2 · উদাহরণ ২** (preload.js + main.js)  
Custom window buttons for a frameless window (frame:false).  
ফ্রেমহীন উইন্ডোর (frame:false) জন্য নিজস্ব বাটন।

```js
// preload.js
contextBridge.exposeInMainWorld('win', {
  minimize: () => ipcRenderer.send('win:minimize'),
  maximize: () => ipcRenderer.send('win:maximize'),
  close: () => ipcRenderer.send('win:close')
});

// main.js
const from = (e) => BrowserWindow.fromWebContents(e.sender);
ipcMain.on('win:minimize', (e) => from(e).minimize());
ipcMain.on('win:maximize', (e) => {
  const w = from(e);
  w.isMaximized() ? w.unmaximize() : w.maximize();
});
ipcMain.on('win:close', (e) => from(e).close());

/* styles.css: let the user drag the window by your title bar */
/* .titlebar { -webkit-app-region: drag }  .titlebar button { -webkit-app-region: no-drag } */
```

**Flow · ফ্লো:** A one-way command travels from a text box to the OS title bar. · একমুখী আদেশ টেক্সট বক্স থেকে OS টাইটেল বারে যায়।

```text
[user] types a title (লেখে)
   ↓
[renderer] api.setTitle() (কল)
   ↓
[preload] ipcRenderer.send (পাঠায়)
   ↓
[main] ipcMain.on (গ্রহণ)
   ↓
[OS / disk] title bar (টাইটেল বদল)
```

**Under the hood · ভেতরের কথা**

Channel names are plain strings, so namespace them ("file:open", "notes:add") to avoid clashes as the app grows. Every message is serialized with the structured clone algorithm: Dates, Maps and typed arrays survive, but functions, DOM nodes and Electron objects do not.

চ্যানেলের নাম সাধারণ স্ট্রিং, তাই অ্যাপ বড় হলে সংঘর্ষ এড়াতে namespace দিন ("file:open", "notes:add")। প্রতিটি বার্তা structured clone অ্যালগরিদমে serialize হয়: Date, Map ও typed array টিকে থাকে, কিন্তু ফাংশন, DOM নোড ও Electron অবজেক্ট নয়।

**Try it · অনুশীলন:** Build a text box that renames the window. Then add a second channel that maximizes the window.  
উইন্ডোর নাম বদলানোর একটি টেক্সট বক্স বানান। তারপর উইন্ডো বড় করার দ্বিতীয় চ্যানেল যোগ করুন।

---

### Day 11: IPC two-way: invoke and handle · দিন ১১: IPC দ্বিমুখী: invoke ও handle

**Goal · লক্ষ্য:** Ask main a question and await the answer.  
মেইনকে প্রশ্ন করে উত্তরের জন্য await করুন।

**Key points · মূল বিষয়**

- invoke returns a Promise; whatever handle returns becomes its value.  
  invoke একটি Promise দেয়; handle যা ফেরত দেয় সেটাই তার মান।
- Values are copied (structured clone): send plain data, not functions or classes.  
  মান কপি হয় (structured clone): সাধারণ ডেটা পাঠান, ফাংশন বা ক্লাস নয়।
- This is the pattern you will use most.  
  এই প্যাটার্নটিই আপনি সবচেয়ে বেশি ব্যবহার করবেন।

**Step by step · ধাপে ধাপে**

1. Add the get-system-info handler to main.  
   মেইনে get-system-info হ্যান্ডলার যোগ করুন।
2. Expose getSystemInfo in the preload.  
   প্রিলোডে getSystemInfo দিন।
3. Call it from an async function in the renderer and show the result.  
   রেন্ডারারের async ফাংশন থেকে ডেকে ফল দেখান।
4. Add the math:sum example and try passing a string to see the validation.  
   math:sum উদাহরণ যোগ করে একটি string পাঠিয়ে যাচাই দেখুন।

**Example 1 · উদাহরণ ১** (main.js + preload.js + renderer.js)

```js
// main.js
const os = require('node:os');
ipcMain.handle('get-system-info', () => ({
  platform: os.platform(),
  cpus: os.cpus().length,
  memoryGB: Math.round(os.totalmem() / 1024 ** 3)
}));

// preload.js
contextBridge.exposeInMainWorld('api', {
  getSystemInfo: () => ipcRenderer.invoke('get-system-info')
});

// renderer.js
async function showInfo() {
  const info = await window.api.getSystemInfo();
  document.getElementById('info').textContent =
    info.platform + ', ' + info.cpus + ' CPUs, ' + info.memoryGB + ' GB';
}
showInfo();
```

**Example 2 · উদাহরণ ২** (main.js + preload.js + renderer.js)  
Passing arguments and checking them before doing the work.  
আর্গুমেন্ট পাঠানো ও কাজের আগে যাচাই করা।

```js
// main.js
ipcMain.handle('math:sum', (_event, numbers) => {
  if (!Array.isArray(numbers) || !numbers.every(Number.isFinite)) {
    throw new Error('numbers only');
  }
  return numbers.reduce((a, b) => a + b, 0);
});

// preload.js (inside the api object)
sum: (numbers) => ipcRenderer.invoke('math:sum', numbers),

// renderer.js (inside an async function)
const total = await window.api.sum([4, 8, 15]);   // 27
```

**Flow · ফ্লো:** A round trip: the renderer asks, main answers through the same channel. · আসা-যাওয়া: রেন্ডারার জিজ্ঞেস করে, মেইন একই চ্যানেলে উত্তর দেয়।

```text
[renderer] await api.getSystemInfo() (প্রশ্ন)
   ↓
[preload] ipcRenderer.invoke (পাঠায়)
   ↓
[main] ipcMain.handle (কাজ করে)
   ↓
[OS / disk] os module (তথ্য আনে)
   ↓
[renderer] Promise resolves (উত্তর পায়)
```

> **Diagram:** invoke/handle is a request with a reply: the renderer awaits, main does the Node.js work and returns.  
> invoke/handle হলো প্রশ্ন-উত্তর: রেন্ডারার অপেক্ষা (await) করে, মেইন Node.js কাজ করে ফল ফেরত দেয়।

| Pattern · ধরন | Renderer side · রেন্ডারার দিক | Main side · মেইন দিক | Use for · কখন |
| --- | --- | --- | --- |
| One-way, renderer → main · একমুখী, রেন্ডারার → মেইন | `ipcRenderer.send` | `ipcMain.on` | Commands: set title, show notification · আদেশ: টাইটেল বদল, নোটিফিকেশন |
| Two-way · দ্বিমুখী | `ipcRenderer.invoke` | `ipcMain.handle` | Questions: read file, get info · প্রশ্ন: ফাইল পড়া, তথ্য আনা |
| One-way, main → renderer · একমুখী, মেইন → রেন্ডারার | `ipcRenderer.on` | `webContents.send` | Events: menu click, timer, update ready · ইভেন্ট: মেনু ক্লিক, টাইমার |
| Avoid · এড়িয়ে চলুন | `ipcRenderer.sendSync` | `event.returnValue` | Freezes the window while waiting · অপেক্ষার সময় উইন্ডো জমে যায় |

**Under the hood · ভেতরের কথা**

A channel can have only one handle(). Registering it twice throws "Attempted to register a second handler", which usually means you registered it inside createWindow. Register handlers once at startup, or call ipcMain.removeHandler first.

একটি চ্যানেলে একটিই handle() থাকতে পারে। দুবার রেজিস্টার করলে "Attempted to register a second handler" ত্রুটি হয়, যার মানে সাধারণত আপনি createWindow-এর ভেতরে রেজিস্টার করেছেন। হ্যান্ডলার শুরুতে একবার রেজিস্টার করুন, অথবা আগে ipcMain.removeHandler ডাকুন।

**Try it · অনুশীলন:** Add a handler that returns os.userInfo().username and greet the user by name on the page.  
os.userInfo().username ফেরত দেয় এমন হ্যান্ডলার যোগ করে পেজে ব্যবহারকারীকে নাম ধরে স্বাগত জানান।

---

### Day 12: IPC main to renderer · দিন ১২: IPC মেইন থেকে রেন্ডারার

**Goal · লক্ষ্য:** Push events from main into a window.  
মেইন থেকে উইন্ডোতে ইভেন্ট পাঠান।

**Key points · মূল বিষয়**

- win.webContents.send targets one window; loop over getAllWindows() for all.  
  win.webContents.send একটি উইন্ডোতে পাঠায়; সবগুলোতে পাঠাতে getAllWindows() লুপ করুন।
- The preload wraps ipcRenderer.on so the page never sees the raw event object.  
  প্রিলোড ipcRenderer.on মুড়ে দেয়, যাতে পেজ কাঁচা event অবজেক্ট না দেখে।
- Typical uses: menu commands, timers, "update downloaded".  
  সাধারণ ব্যবহার: মেনু কমান্ড, টাইমার, "আপডেট ডাউনলোড হয়েছে"।

**Step by step · ধাপে ধাপে**

1. Add the tick timer in main after the window is created.  
   উইন্ডো তৈরির পর মেইনে tick টাইমার যোগ করুন।
2. Expose onTick with an unsubscribe return value.  
   unsubscribe ফেরতসহ onTick দিন।
3. Show the time in a big element on the page.  
   পেজে একটি বড় এলিমেন্টে সময় দেখান।
4. Add a Pause button that calls stop().  
   stop() ডাকে এমন Pause বাটন যোগ করুন।

**Example 1 · উদাহরণ ১** (main.js + preload.js + renderer.js)

```js
// main.js — inside a menu template (day 15)
{ label: 'Increment', accelerator: 'CmdOrCtrl+Up',
  click: () => win.webContents.send('update-counter', 1) }

// preload.js
contextBridge.exposeInMainWorld('api', {
  onUpdateCounter: (callback) =>
    ipcRenderer.on('update-counter', (_event, value) => callback(value))
});

// renderer.js
const counter = document.getElementById('count');
window.api.onUpdateCounter((value) => {
  counter.textContent = Number(counter.textContent) + value;
});
```

**Example 2 · উদাহরণ ২** (main.js + preload.js + renderer.js)  
Return an unsubscribe function so listeners never pile up.  
unsubscribe ফাংশন ফেরত দিন যাতে listener জমে না যায়।

```js
// main.js
setInterval(() => {
  win.webContents.send('tick', new Date().toLocaleTimeString());
}, 1000);

// preload.js (inside the api object)
onTick: (callback) => {
  const listener = (_event, time) => callback(time);
  ipcRenderer.on('tick', listener);
  return () => ipcRenderer.removeListener('tick', listener);
},

// renderer.js
const stop = window.api.onTick((time) => { clock.textContent = time; });
document.getElementById('pause').onclick = stop;
```

**Flow · ফ্লো:** Main speaks first: a timer in main drives a live clock in the page. · মেইন আগে বলে: মেইনের টাইমার পেজে লাইভ ঘড়ি চালায়।

```text
[main] setInterval 1 s (টাইমার)
   ↓
[main] webContents.send (পাঠায়)
   ↓
[preload] ipcRenderer.on (শোনে)
   ↓
[renderer] callback(time) (কলব্যাক)
   ↓
[user] live clock (ঘড়ি দেখে)
```

> **Diagram:** Main can speak first: it pushes an event to one window, and the preload hands it to your callback.  
> মেইন আগে কথা বলতে পারে: এক উইন্ডোতে ইভেন্ট পাঠায়, প্রিলোড তা আপনার callback-এ দেয়।

**Under the hood · ভেতরের কথা**

Each call to ipcRenderer.on adds a listener that lives as long as the page. Subscribe twice and your callback fires twice; Node warns with MaxListenersExceededWarning. Have the preload return an unsubscribe function that calls ipcRenderer.removeListener.

প্রতিবার ipcRenderer.on ডাকলে একটি listener যুক্ত হয়, যা পেজ যতক্ষণ থাকে ততক্ষণ থাকে। দুবার subscribe করলে callback দুবার চলে; Node MaxListenersExceededWarning দেয়। প্রিলোড থেকে একটি unsubscribe ফাংশন ফেরত দিন, যা ipcRenderer.removeListener ডাকে।

**Try it · অনুশীলন:** Send the current time from main every second with setInterval and show it as a live clock.  
setInterval দিয়ে প্রতি সেকেন্ডে মেইন থেকে সময় পাঠিয়ে একটি লাইভ ঘড়ি দেখান।

---

### Day 13: IPC errors and validation · দিন ১৩: IPC ত্রুটি ও যাচাই

**Goal · লক্ষ্য:** Make IPC fail safely and reject bad input.  
IPC নিরাপদে ব্যর্থ করুন ও খারাপ ইনপুট বাতিল করুন।

**Key points · মূল বিষয়**

- Throwing inside handle rejects the renderer's Promise; catch it with try/catch.  
  handle-এর ভেতরে throw করলে রেন্ডারারের Promise reject হয়; try/catch দিয়ে ধরুন।
- The message arrives prefixed: "Error invoking remote method 'read-note': Error: …".  
  বার্তার আগে যুক্ত থাকে: "Error invoking remote method 'read-note': Error: …"।
- Treat every argument from a renderer as untrusted: check type, length and format.  
  রেন্ডারারের প্রতিটি আর্গুমেন্ট অবিশ্বস্ত ধরুন: টাইপ, দৈর্ঘ্য ও ফরম্যাট যাচাই করুন।

**Step by step · ধাপে ধাপে**

1. Write the read-note handler with the name check.  
   নাম যাচাইসহ read-note হ্যান্ডলার লিখুন।
2. Create a test note file in the userData folder by hand.  
   userData ফোল্ডারে হাতে একটি টেস্ট নোট ফাইল বানান।
3. Call it with good and bad names and compare the errors.  
   ভালো ও খারাপ নাম দিয়ে ডেকে ত্রুটিগুলো তুলনা করুন।
4. Refactor to safeHandle and update the renderer.  
   safeHandle-এ রূপান্তর করে রেন্ডারার আপডেট করুন।

**Example 1 · উদাহরণ ১** (main.js + renderer.js)

```js
// main.js
const fs = require('node:fs/promises');
ipcMain.handle('read-note', async (event, name) => {
  if (typeof name !== 'string' || !/^[\w-]{1,40}$/.test(name)) {
    throw new Error('Invalid note name');
  }
  const file = path.join(app.getPath('userData'), name + '.txt');
  return fs.readFile(file, 'utf8');
});

// renderer.js
async function open(name) {
  try {
    editor.value = await window.api.readNote(name);
  } catch (err) {
    status.textContent = 'Could not open: ' + err.message;
  }
}
```

**Example 2 · উদাহরণ ২** (main.js + renderer.js)  
A wrapper that returns { ok, data, error } so the renderer never needs try/catch.  
একটি wrapper যা { ok, data, error } দেয়, যাতে রেন্ডারারে try/catch লাগে না।

```js
// main.js
function safeHandle(channel, fn) {
  ipcMain.handle(channel, async (event, ...args) => {
    try {
      return { ok: true, data: await fn(event, ...args) };
    } catch (err) {
      console.error(channel, err);
      return { ok: false, error: err.message };   // clean message, no prefix
    }
  });
}

safeHandle('read-note', async (_event, name) => { /* day 13 code */ });

// renderer.js
const res = await window.api.readNote('today');
if (res.ok) editor.value = res.data;
else status.textContent = res.error;
```

**Flow · ফ্লো:** A bad request is stopped in main and reported back politely. · খারাপ অনুরোধ মেইনে থামে এবং ভদ্রভাবে জানানো হয়।

```text
[renderer] readNote("../x") (অনুরোধ)
   ↓
[preload] invoke (পাঠায়)
   ↓
[main] validate name (যাচাই)
   ↓
[main] throw Error (বাতিল)
   ↓
[renderer] catch → message (ত্রুটি দেখায়)
```

**Under the hood · ভেতরের কথা**

Checking arguments is half the job; also check who is asking. event.senderFrame.url tells you which page sent the message, so a handler can refuse anything that is not one of your own file:// pages. This matters as soon as any window shows remote content.

আর্গুমেন্ট যাচাই অর্ধেক কাজ; কে জিজ্ঞেস করছে তাও দেখুন। event.senderFrame.url বলে কোন পেজ বার্তা পাঠিয়েছে, তাই হ্যান্ডলার আপনার নিজের file:// পেজ ছাড়া সব প্রত্যাখ্যান করতে পারে। কোনো উইন্ডো বাইরের কনটেন্ট দেখানো শুরু করলেই এটি জরুরি।

**Try it · অনুশীলন:** Call readNote with "../secret" and with a missing name. Check that both show a friendly error and nothing crashes.  
"../secret" ও না-থাকা নাম দিয়ে readNote কল করুন। দুটোতেই সুন্দর ত্রুটি দেখায় এবং কিছু ক্র্যাশ করে না, নিশ্চিত হন।

---

### Day 14: Project 2: system monitor · দিন ১৪: প্রজেক্ট ২: সিস্টেম মনিটর

**Goal · লক্ষ্য:** A live dashboard of memory and uptime using invoke/handle.  
invoke/handle দিয়ে মেমরি ও আপটাইমের লাইভ ড্যাশবোর্ড।

**Key points · মূল বিষয়**

- Main reads os data; the renderer polls every 2 seconds and redraws.  
  মেইন os ডেটা পড়ে; রেন্ডারার প্রতি ২ সেকেন্ডে জিজ্ঞেস করে আবার আঁকে।
- Draw the memory bar with a div whose width is a percentage.  
  মেমরি বার আঁকুন একটি div দিয়ে, যার width শতাংশে।
- os.loadavg() is always 0 on Windows: hide it there.  
  Windows-এ os.loadavg() সবসময় 0: সেখানে লুকিয়ে রাখুন।

**Step by step · ধাপে ধাপে**

1. Start a new project called system-monitor with a preload.  
   preload সহ system-monitor নামে নতুন প্রজেক্ট শুরু করুন।
2. Write the stats handler in main.  
   মেইনে stats হ্যান্ডলার লিখুন।
3. Build the page: a memory bar, uptime text and a canvas.  
   পেজ বানান: মেমরি বার, আপটাইম লেখা ও একটি ক্যানভাস।
4. Poll every 2 seconds and draw the sparkline.  
   প্রতি ২ সেকেন্ডে জিজ্ঞেস করে স্পার্কলাইন আঁকুন।

**Example 1 · উদাহরণ ১** (main.js + renderer.js)

```js
// main.js
ipcMain.handle('stats', () => {
  const total = os.totalmem(), free = os.freemem();
  return {
    usedPct: Math.round((1 - free / total) * 100),
    totalGB: (total / 1024 ** 3).toFixed(1),
    uptimeH: (os.uptime() / 3600).toFixed(1)
  };
});

// renderer.js
async function refresh() {
  const s = await window.api.stats();
  memBar.style.width = s.usedPct + '%';
  memText.textContent = s.usedPct + '% of ' + s.totalGB + ' GB used';
  uptime.textContent = s.uptimeH + ' h';
}
refresh();
setInterval(refresh, 2000);
```

**Example 2 · উদাহরণ ২** (renderer.js)  
A sparkline of the last 60 readings drawn on a canvas.  
শেষ ৬০টি মানের স্পার্কলাইন, ক্যানভাসে আঁকা।

```js
const history = [];
const canvas = document.getElementById('spark');   // <canvas width="300" height="60">
const ctx = canvas.getContext('2d');

function drawSpark(value) {
  history.push(value);
  if (history.length > 60) history.shift();
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.beginPath();
  history.forEach((v, i) => {
    const x = (i / 59) * canvas.width;
    const y = canvas.height - (v / 100) * canvas.height;
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  });
  ctx.strokeStyle = '#00463c';
  ctx.lineWidth = 2;
  ctx.stroke();
}
// call drawSpark(s.usedPct) inside refresh()
```

**Flow · ফ্লো:** The monitor's loop, repeated every two seconds. · মনিটরের চক্র, প্রতি দুই সেকেন্ডে।

```text
[renderer] setInterval 2 s (টাইমার)
   ↓
[preload] invoke("stats") (প্রশ্ন)
   ↓
[main] os.freemem() (মেমরি পড়ে)
   ↓
[renderer] bar width % (বার আঁকে)
   ↓
[user] sees the chart (দেখে)
```

**Under the hood · ভেতরের কথা**

Polling (renderer asks every 2 s) and pushing (main sends every 2 s) look the same on screen. Polling stops by itself when the window closes and is easier to reason about; pushing is better when the data changes rarely and you want updates the moment they happen.

Polling (রেন্ডারার প্রতি ২ সেকেন্ডে জিজ্ঞেস করে) আর pushing (মেইন প্রতি ২ সেকেন্ডে পাঠায়) স্ক্রিনে একই দেখায়। উইন্ডো বন্ধ হলে polling নিজেই থেমে যায় এবং বোঝা সহজ; ডেটা কম বদলালে এবং সাথে সাথে আপডেট চাইলে pushing ভালো।

**Try it · অনুশীলন:** Add CPU count and model (os.cpus()[0].model) and turn the bar coral above 80%.  
CPU সংখ্যা ও মডেল (os.cpus()[0].model) যোগ করুন এবং ৮০%-এর বেশি হলে বার লাল-কমলা করুন।

#### Complete source code: system-monitor · সম্পূর্ণ সোর্স কোড

Six files, one folder. npm install, then npm start: the numbers refresh every two seconds.  
এক ফোল্ডারে ছয়টি ফাইল। npm install, তারপর npm start: সংখ্যাগুলো প্রতি দুই সেকেন্ডে বদলাবে।

`system-monitor/package.json`

```json
{
  "name": "system-monitor",
  "version": "1.0.0",
  "description": "Project 2 of Electron in 30 days: live memory, CPU and uptime",
  "main": "main.js",
  "scripts": {
    "start": "electron ."
  },
  "devDependencies": {
    "electron": "^45.7.0"
  }
}
```

`system-monitor/main.js`

```js
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('node:path');
const os = require('node:os');

function createWindow() {
  const win = new BrowserWindow({
    width: 520,
    height: 560,
    show: false,
    backgroundColor: '#0c1a16',
    title: 'System Monitor',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });

  win.once('ready-to-show', () => win.show());
  win.loadFile(path.join(__dirname, 'index.html'));
}

// two-way IPC: the renderer asks, main answers with plain data
ipcMain.handle('stats', () => {
  const total = os.totalmem();
  const free = os.freemem();
  const cpus = os.cpus();
  return {
    host: os.hostname(),
    platform: os.platform() + ' ' + os.arch(),
    cpuModel: cpus[0] ? cpus[0].model.trim() : 'unknown',
    cpuCount: cpus.length,
    usedPct: Math.round((1 - free / total) * 100),
    usedGB: ((total - free) / 1024 ** 3).toFixed(1),
    totalGB: (total / 1024 ** 3).toFixed(1),
    uptimeH: (os.uptime() / 3600).toFixed(1)
  };
});

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
```

`system-monitor/preload.js`

```js
const { contextBridge, ipcRenderer } = require('electron');

// the page gets exactly one function, nothing else
contextBridge.exposeInMainWorld('api', {
  stats: () => ipcRenderer.invoke('stats')
});
```

`system-monitor/index.html`

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta http-equiv="Content-Security-Policy"
        content="default-src 'self'; script-src 'self'; style-src 'self'">
  <link rel="stylesheet" href="styles.css">
  <title>System Monitor</title>
</head>
<body>
  <header>
    <h1>System Monitor</h1>
    <p id="host">…</p>
  </header>

  <section class="card">
    <h2>Memory · মেমরি</h2>
    <div class="bar"><div id="memBar"></div></div>
    <p id="memText">…</p>
    <canvas id="spark" width="440" height="70"></canvas>
  </section>

  <section class="grid">
    <div class="card"><h2>CPU</h2><p id="cpu">…</p></div>
    <div class="card"><h2>Uptime · চালু আছে</h2><p id="uptime">…</p></div>
  </section>

  <script src="renderer.js"></script>
</body>
</html>
```

`system-monitor/styles.css`

```css
* { box-sizing: border-box; }

body {
  margin: 0;
  padding: 24px;
  background: #0c1a16;
  color: #e6eee9;
  font-family: system-ui, 'Hind Siliguri', sans-serif;
}

header h1 { margin: 0; font-size: 26px; }
header p { margin: 4px 0 18px; color: #9fb8ae; }

.card {
  background: #13261f;
  border-radius: 14px;
  padding: 16px 18px;
  margin-bottom: 14px;
}
.card h2 { margin: 0 0 10px; font-size: 14px; color: #9fb8ae; font-weight: 600; }
.card p { margin: 8px 0 0; font-size: 18px; }

.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }

.bar { height: 14px; background: #22352e; border-radius: 999px; overflow: hidden; }
#memBar { height: 100%; width: 0; background: #8fdcc3; transition: width .4s; }
#memBar.high { background: #ff6f59; }   /* above 80% */

canvas { width: 100%; height: 70px; margin-top: 12px; display: block; }
```

`system-monitor/renderer.js`

```js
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
```

---

### Week 2 quiz · সপ্তাহ ২ কুইজ

1. Which pair returns a value to the renderer? · কোন জোড়া রেন্ডারারে মান ফেরত দেয়?
   - a) send / on
   - b) invoke / handle
   - c) webContents.send / ipcRenderer.on

   **Answer · উত্তর:** b) invoke returns a Promise that resolves with whatever handle returns. · invoke একটি Promise দেয়, handle যা ফেরত দেয় তা দিয়ে সেটি resolve হয়।

2. Where does require("fs") work by default? · ডিফল্টভাবে require("fs") কোথায় কাজ করে?
   - a) Renderer · রেন্ডারার
   - b) Sandboxed preload · স্যান্ডবক্সড প্রিলোড
   - c) Main process · মেইন প্রসেস

   **Answer · উত্তর:** c) Only main has full Node.js; a sandboxed preload gets a small set of modules. · শুধু মেইনে পূর্ণ Node.js আছে; স্যান্ডবক্সড প্রিলোড অল্প কিছু মডিউল পায়।

3. What should a preload expose? · প্রিলোড কী দেওয়া উচিত?
   - a) The whole ipcRenderer · পুরো ipcRenderer
   - b) Small, named functions · ছোট, নির্দিষ্ট নামের ফাংশন
   - c) The fs module · fs মডিউল

   **Answer · উত্তর:** b) Each exposed function is a door; keep only the doors you need. · প্রতিটি দেওয়া ফাংশন একটি দরজা; শুধু দরকারি দরজাগুলো রাখুন।

---

## Week 3: Native desktop features · সপ্তাহ ৩: নেটিভ ডেস্কটপ ফিচার

Menus, dialogs, files, notifications, tray and multiple windows: what makes it feel like a real desktop app.  
মেনু, ডায়ালগ, ফাইল, নোটিফিকেশন, ট্রে ও একাধিক উইন্ডো: যা একে আসল ডেস্কটপ অ্যাপ বানায়।

*Days 15–21 · about 11 hours · দিন ১৫–২১ · প্রায় ১১ ঘণ্টা*

### Day 15: Application and context menus · দিন ১৫: অ্যাপ ও কনটেক্সট মেনু

**Goal · লক্ষ্য:** Give the app a real menu bar and a right-click menu.  
অ্যাপে আসল মেনু বার ও রাইট-ক্লিক মেনু দিন।

**Key points · মূল বিষয়**

- Menus are arrays of items; role gives you standard ones (copy, paste, quit) for free.  
  মেনু হলো আইটেমের অ্যারে; role দিলে স্ট্যান্ডার্ড আইটেম (copy, paste, quit) এমনিই পাবেন।
- accelerator adds a keyboard shortcut; CmdOrCtrl works on every OS.  
  accelerator কীবোর্ড শর্টকাট দেয়; CmdOrCtrl সব OS-এ চলে।
- A context menu is built in main and popped up when the renderer asks.  
  কনটেক্সট মেনু মেইনে তৈরি হয় এবং রেন্ডারার চাইলে দেখানো হয়।

**Step by step · ধাপে ধাপে**

1. Write the application menu template and set it.  
   অ্যাপ্লিকেশন মেনু টেমপ্লেট লিখে সেট করুন।
2. Add a New Note item with CmdOrCtrl+N that sends "new-note".  
   CmdOrCtrl+N সহ New Note আইটেম দিন যা "new-note" পাঠায়।
3. Listen for new-note in the preload and clear a textarea.  
   প্রিলোডে new-note শুনে একটি textarea খালি করুন।
4. Add the context menu and react to word-wrap in the page.  
   কনটেক্সট মেনু যোগ করে পেজে word-wrap অনুযায়ী বদলান।

**Example 1 · উদাহরণ ১** (main.js)

```js
const { Menu } = require('electron');
const isMac = process.platform === 'darwin';

const template = [
  ...(isMac ? [{ role: 'appMenu' }] : []),
  { label: 'File', submenu: [
    { label: 'New Note', accelerator: 'CmdOrCtrl+N',
      click: () => win.webContents.send('new-note') },
    { type: 'separator' },
    isMac ? { role: 'close' } : { role: 'quit' }
  ]},
  { role: 'editMenu' },
  { role: 'viewMenu' }
];
Menu.setApplicationMenu(Menu.buildFromTemplate(template));

// right-click menu, requested by the renderer
ipcMain.on('show-context-menu', (event) => {
  Menu.buildFromTemplate([{ role: 'copy' }, { role: 'paste' }])
    .popup({ window: BrowserWindow.fromWebContents(event.sender) });
});
```

**Example 2 · উদাহরণ ২** (preload.js + main.js)  
A right-click menu with a checkbox item whose state the page receives.  
চেকবক্স আইটেমসহ রাইট-ক্লিক মেনু, যার অবস্থা পেজ পায়।

```js
// preload.js — ask main for a menu on right-click
window.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  ipcRenderer.send('show-context-menu');
});

// main.js
let wordWrap = true;
ipcMain.on('show-context-menu', (event) => {
  Menu.buildFromTemplate([
    { role: 'cut' }, { role: 'copy' }, { role: 'paste' },
    { type: 'separator' },
    { label: 'Word wrap', type: 'checkbox', checked: wordWrap,
      click: (item) => {
        wordWrap = item.checked;
        event.sender.send('word-wrap', wordWrap);
      } }
  ]).popup({ window: BrowserWindow.fromWebContents(event.sender) });
});
```

**Flow · ফ্লো:** A keyboard shortcut reaches the page through the menu. · কীবোর্ড শর্টকাট মেনুর মাধ্যমে পেজে পৌঁছায়।

```text
[user] Ctrl+N (চাপে)
   ↓
[main] menu accelerator (মেনু ধরে)
   ↓
[main] click() (চলে)
   ↓
[main] send("new-note") (পাঠায়)
   ↓
[renderer] clear editor (খালি করে)
```

**Under the hood · ভেতরের কথা**

Roles map to the OS's own actions and labels, so "copy" is translated and behaves natively. On macOS the first menu always becomes the app-name menu. On Windows and Linux, Menu.setApplicationMenu(null) removes the menu bar entirely.

Role-গুলো OS-এর নিজস্ব কাজ ও লেবেলের সাথে মেলে, তাই "copy" অনূদিত হয় এবং নেটিভভাবে কাজ করে। macOS-এ প্রথম মেনু সবসময় অ্যাপের নামের মেনু হয়। Windows ও Linux-এ Menu.setApplicationMenu(null) মেনু বার পুরোপুরি সরিয়ে দেয়।

**Try it · অনুশীলন:** Add a Help menu with an "About" item that opens a message box (preview of day 16).  
"About" আইটেমসহ একটি Help মেনু যোগ করুন, যা একটি মেসেজ বক্স খোলে (দিন ১৬-র প্রিভিউ)।

---

### Day 16: Native dialogs · দিন ১৬: নেটিভ ডায়ালগ

**Goal · লক্ষ্য:** Use the OS file pickers and message boxes.  
OS-এর ফাইল পিকার ও মেসেজ বক্স ব্যবহার করুন।

**Key points · মূল বিষয়**

- Dialogs live in main; the renderer asks for one through invoke.  
  ডায়ালগ মেইনে থাকে; রেন্ডারার invoke দিয়ে চায়।
- Pass the parent window so the dialog attaches to it (a sheet on macOS).  
  প্যারেন্ট উইন্ডো দিন যাতে ডায়ালগ তার সাথে যুক্ত থাকে (macOS-এ sheet)।
- Always handle canceled: the user may close the dialog.  
  সবসময় canceled সামলান: ব্যবহারকারী ডায়ালগ বন্ধ করতে পারেন।

**Step by step · ধাপে ধাপে**

1. Add the pick-file handler and a button that shows the chosen path.  
   pick-file হ্যান্ডলার ও বেছে নেওয়া পাথ দেখানোর বাটন দিন।
2. Add confirm-delete and connect it to a Delete button.  
   confirm-delete যোগ করে Delete বাটনে যুক্ত করুন।
3. Cancel each dialog once to check the canceled path works.  
   প্রতিটি ডায়ালগ একবার বাতিল করে canceled পথ কাজ করে কিনা দেখুন।
4. Add the PDF export and open the file it creates.  
   PDF এক্সপোর্ট যোগ করে তৈরি ফাইলটি খুলুন।

**Example 1 · উদাহরণ ১** (main.js)

```js
const { dialog } = require('electron');

ipcMain.handle('pick-file', async (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  const { canceled, filePaths } = await dialog.showOpenDialog(win, {
    properties: ['openFile'],
    filters: [{ name: 'Text', extensions: ['txt', 'md'] }]
  });
  return canceled ? null : filePaths[0];
});

ipcMain.handle('confirm-delete', async (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  const { response } = await dialog.showMessageBox(win, {
    type: 'warning', buttons: ['Delete', 'Cancel'], defaultId: 1,
    message: 'Delete this note?'
  });
  return response === 0;
});
```

**Example 2 · উদাহরণ ২** (main.js)  
Export the current page as a PDF and reveal it in the file explorer.  
বর্তমান পেজ PDF হিসেবে এক্সপোর্ট করে ফাইল এক্সপ্লোরারে দেখান।

```js
const { dialog, shell } = require('electron');

ipcMain.handle('export-pdf', async (event) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  const { canceled, filePath } = await dialog.showSaveDialog(win, {
    defaultPath: path.join(app.getPath('documents'), 'note.pdf'),
    filters: [{ name: 'PDF', extensions: ['pdf'] }]
  });
  if (canceled) return false;

  const pdf = await event.sender.printToPDF({ pageSize: 'A4' });
  await fs.promises.writeFile(filePath, pdf);
  shell.showItemInFolder(filePath);
  return true;
});
```

**Flow · ফ্লো:** Only main can open a native dialog; the page just asks. · শুধু মেইন নেটিভ ডায়ালগ খুলতে পারে; পেজ শুধু চায়।

```text
[user] clicks Open (ক্লিক)
   ↓
[renderer] api.pickFile() (অনুরোধ)
   ↓
[main] showOpenDialog (ডায়ালগ)
   ↓
[OS / disk] native picker (OS-এর পিকার)
   ↓
[renderer] path or null (ফল)
```

| Method · মেথড | Shows · দেখায় | Returns · ফেরত দেয় |
| --- | --- | --- |
| `showOpenDialog` | Pick file(s) or folder · ফাইল/ফোল্ডার বাছাই | `{ canceled, filePaths }` |
| `showSaveDialog` | Choose where to save · কোথায় সেভ হবে | `{ canceled, filePath }` |
| `showMessageBox` | Question with buttons · বাটনসহ প্রশ্ন | (button index) · (বাটনের ইনডেক্স) |
| `showErrorBox` | Simple error, works before ready · সাধারণ ত্রুটি, ready-র আগেও চলে | Nothing · কিছু না |

**Under the hood · ভেতরের কথা**

Every dialog also has a Sync version (showOpenDialogSync). Avoid it in main: while it is open, the main process cannot answer any IPC, so other windows stop updating. The async version returns a Promise and keeps everything else alive.

প্রতিটি ডায়ালগের একটি Sync ভার্সনও আছে (showOpenDialogSync)। মেইনে এটি এড়ান: এটি খোলা থাকলে মেইন কোনো IPC-র উত্তর দিতে পারে না, ফলে অন্য উইন্ডো আপডেট বন্ধ করে। async ভার্সন Promise দেয় এবং বাকি সব চালু রাখে।

**Try it · অনুশীলন:** Add a Delete button that asks for confirmation and only clears the text if the user clicks Delete.  
একটি Delete বাটন দিন যা নিশ্চিতকরণ চায় এবং শুধু Delete চাপলে লেখা মুছে।

---

### Day 17: Reading and writing files · দিন ১৭: ফাইল পড়া ও লেখা

**Goal · লক্ষ্য:** Open and save real text files from disk.  
ডিস্ক থেকে আসল টেক্সট ফাইল খুলুন ও সেভ করুন।

**Key points · মূল বিষয়**

- Use fs/promises in main so the app never freezes on a large file.  
  মেইনে fs/promises ব্যবহার করুন যাতে বড় ফাইলে অ্যাপ না জমে।
- Let main choose the path with a dialog; the renderer only sends the text.  
  ডায়ালগ দিয়ে মেইন পাথ বাছবে; রেন্ডারার শুধু লেখা পাঠাবে।
- Remember the last opened path in main so Save can reuse it.  
  শেষ খোলা পাথ মেইনে মনে রাখুন যাতে Save আবার ব্যবহার করতে পারে।

**Step by step · ধাপে ধাপে**

1. Write file:open and file:save in main using fs/promises.  
   fs/promises দিয়ে মেইনে file:open ও file:save লিখুন।
2. Expose openFile and saveFile in the preload.  
   প্রিলোডে openFile ও saveFile দিন।
3. Build a page with a textarea and Open / Save buttons.  
   textarea ও Open / Save বাটনসহ পেজ বানান।
4. Switch saving to atomicWrite.  
   সেভকে atomicWrite-এ বদলান।
5. Add drag-and-drop with an openPath handler that only accepts .txt and .md.  
   শুধু .txt ও .md গ্রহণকারী openPath হ্যান্ডলারসহ ড্র্যাগ-অ্যান্ড-ড্রপ যোগ করুন।

**Example 1 · উদাহরণ ১** (main.js)

```js
const fs = require('node:fs/promises');
let currentPath = null;

ipcMain.handle('file:open', async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog({
    filters: [{ name: 'Notes', extensions: ['txt', 'md'] }]
  });
  if (canceled) return null;
  currentPath = filePaths[0];
  return { path: currentPath, text: await fs.readFile(currentPath, 'utf8') };
});

ipcMain.handle('file:save', async (_event, text) => {
  if (!currentPath) {
    const { canceled, filePath } = await dialog.showSaveDialog({ defaultPath: 'note.md' });
    if (canceled) return false;
    currentPath = filePath;
  }
  await fs.writeFile(currentPath, String(text), 'utf8');
  return true;
});
```

**Example 2 · উদাহরণ ২** (main.js + preload.js + renderer.js)  
Atomic writes, the OS recent-files list, and opening a file by dragging it onto the window.  
Atomic লেখা, OS-এর সাম্প্রতিক ফাইল তালিকা, আর উইন্ডোতে টেনে এনে ফাইল খোলা।

```js
// main.js
async function atomicWrite(file, text) {
  const tmp = file + '.tmp';
  await fs.writeFile(tmp, text, 'utf8');
  await fs.rename(tmp, file);          // all-or-nothing on the same disk
  app.addRecentDocument(file);         // Windows jump list, macOS Dock menu
}

// preload.js — files dropped on the page carry a hidden path
const { webUtils } = require('electron');
contextBridge.exposeInMainWorld('drop', {
  pathFor: (file) => webUtils.getPathForFile(file)
});

// renderer.js
document.addEventListener('dragover', (e) => e.preventDefault());
document.addEventListener('drop', async (e) => {
  e.preventDefault();
  const p = window.drop.pathFor(e.dataTransfer.files[0]);
  const file = await window.api.openPath(p);   // main checks the extension
  if (file) editor.value = file.text;
});
```

**Flow · ফ্লো:** A safe save: the text travels to main, main writes it atomically. · নিরাপদ সেভ: লেখা মেইনে যায়, মেইন atomically লেখে।

```text
[user] Ctrl+S (চাপে)
   ↓
[renderer] api.saveFile(text) (পাঠায়)
   ↓
[main] write .tmp (অস্থায়ী ফাইল)
   ↓
[OS / disk] rename → note.md (বদলে বসায়)
   ↓
[renderer] "Saved" (জানায়)
```

**Under the hood · ভেতরের কথা**

If the app crashes in the middle of writeFile, the file can be left half-written. Professional apps save atomically: write to note.md.tmp, then fs.rename it over the original. On the same disk the rename is all-or-nothing, so the user keeps either the old version or the new one.

writeFile-এর মাঝপথে অ্যাপ ক্র্যাশ করলে ফাইল আধা-লেখা থেকে যেতে পারে। পেশাদার অ্যাপ atomically সেভ করে: note.md.tmp-এ লিখে তারপর fs.rename দিয়ে মূল ফাইলের জায়গায় বসায়। একই ডিস্কে rename হয় পুরো হয়, নয়তো একটুও না, তাই ব্যবহারকারী পুরোনো বা নতুন যেকোনো একটি সম্পূর্ণ ফাইল পান।

**Try it · অনুশীলন:** Expose openFile and saveFile in preload and connect them to two buttons and a textarea.  
preload-এ openFile ও saveFile দিয়ে দুটি বাটন ও একটি textarea-র সাথে যুক্ত করুন।

---

### Day 18: Notifications · দিন ১৮: নোটিফিকেশন

**Goal · লক্ষ্য:** Show system notifications from your app.  
অ্যাপ থেকে সিস্টেম নোটিফিকেশন দেখান।

**Key points · মূল বিষয়**

- From main: the Notification class. From the renderer: the web Notification API also works.  
  মেইন থেকে: Notification ক্লাস। রেন্ডারার থেকে: ওয়েব Notification API-ও চলে।
- On Windows call app.setAppUserModelId() with your app id, or notifications show "electron.app".  
  Windows-এ app.setAppUserModelId() দিয়ে অ্যাপ id দিন, নইলে "electron.app" দেখায়।
- Check Notification.isSupported() before showing.  
  দেখানোর আগে Notification.isSupported() যাচাই করুন।

**Step by step · ধাপে ধাপে**

1. Set the AppUserModelId on Windows.  
   Windows-এ AppUserModelId সেট করুন।
2. Add the notify handler and a "Remind me in 10 s" button using setTimeout.  
   notify হ্যান্ডলার ও setTimeout দিয়ে "১০ সেকেন্ড পরে মনে করাও" বাটন দিন।
3. Make clicking the notification show and focus the window.  
   নোটিফিকেশনে ক্লিক করলে উইন্ডো দেখান ও ফোকাস করুন।
4. Try setProgressBar with a 25-minute focus timer.  
   ২৫ মিনিটের ফোকাস টাইমারে setProgressBar চালিয়ে দেখুন।

**Example 1 · উদাহরণ ১** (main.js)

```js
const { Notification } = require('electron');

app.whenReady().then(() => {
  if (process.platform === 'win32') app.setAppUserModelId('com.example.notes');
});

ipcMain.on('notify', (_event, body) => {
  if (!Notification.isSupported()) return;
  const n = new Notification({ title: 'Reminder', body: String(body) });
  n.on('click', () => win.show());
  n.show();
});
```

**Example 2 · উদাহরণ ২** (renderer.js + main.js)  
The web Notification API needs no IPC, and three other ways to get attention.  
ওয়েব Notification API-তে IPC লাগে না, আর মনোযোগ টানার আরও তিনটি উপায়।

```js
// renderer.js — simplest case, no IPC
const n = new Notification('Timer done', { body: 'Your 25-minute focus session is over.' });
n.onclick = () => console.log('notification clicked');

// main.js — other ways to get attention
win.setProgressBar(0.5);   // progress on the taskbar / dock icon (-1 removes it)
win.flashFrame(true);      // flash the taskbar button (Windows)
app.setBadgeCount(3);      // number badge (macOS and Linux)
```

**Flow · ফ্লো:** A reminder leaves the app, appears in the OS, and brings the user back. · রিমাইন্ডার অ্যাপ ছেড়ে OS-এ দেখা দেয় এবং ব্যবহারকারীকে ফিরিয়ে আনে।

```text
[user] "Remind me" (ক্লিক)
   ↓
[renderer] api.remind(text) (পাঠায়)
   ↓
[main] setTimeout 10 s (অপেক্ষা)
   ↓
[OS / disk] OS notification (নোটিফিকেশন)
   ↓
[user] click → window (উইন্ডো সামনে)
```

**Under the hood · ভেতরের কথা**

On Windows a toast is tied to an AppUserModelID and a Start-menu shortcut; the Squirrel installer from day 28 creates both, which is why notifications look right only after installing. On macOS the first notification triggers a permission prompt the user can deny.

Windows-এ টোস্ট নোটিফিকেশন একটি AppUserModelID ও Start-মেনু শর্টকাটের সাথে যুক্ত; দিন ২৮-এর Squirrel ইনস্টলার দুটোই তৈরি করে, তাই ইনস্টলের পরই নোটিফিকেশন ঠিক দেখায়। macOS-এ প্রথম নোটিফিকেশনে অনুমতি চাওয়া হয়, ব্যবহারকারী তা প্রত্যাখ্যান করতে পারেন।

**Try it · অনুশীলন:** Make a "Remind me in 10 seconds" button. Clicking the notification should bring the window to the front.  
"১০ সেকেন্ড পরে মনে করাও" বাটন বানান। নোটিফিকেশনে ক্লিক করলে উইন্ডো সামনে আসবে।

---

### Day 19: Tray icon and global shortcuts · দিন ১৯: ট্রে আইকন ও গ্লোবাল শর্টকাট

**Goal · লক্ষ্য:** Keep the app reachable from the taskbar and the keyboard.  
টাস্কবার ও কীবোর্ড থেকে অ্যাপে পৌঁছানো যায় এমন করুন।

**Key points · মূল বিষয়**

- Keep the Tray in a variable outside functions, or it is garbage-collected and vanishes.  
  Tray ফাংশনের বাইরে ভ্যারিয়েবলে রাখুন, নইলে garbage-collect হয়ে হারিয়ে যায়।
- Global shortcuts work even when the app is not focused; register after ready.  
  গ্লোবাল শর্টকাট অ্যাপ ফোকাসে না থাকলেও কাজ করে; ready-র পর রেজিস্টার করুন।
- Unregister all shortcuts in will-quit.  
  will-quit-এ সব শর্টকাট আনরেজিস্টার করুন।

**Step by step · ধাপে ধাপে**

1. Make or download a small PNG icon and save it as icon.png.  
   একটি ছোট PNG আইকন বানিয়ে বা নামিয়ে icon.png নামে রাখুন।
2. Create the Tray with a tooltip and a Show / Quit menu.  
   টুলটিপ ও Show / Quit মেনুসহ Tray তৈরি করুন।
3. Register the global shortcut and check its return value.  
   গ্লোবাল শর্টকাট রেজিস্টার করে ফেরত মান যাচাই করুন।
4. Add close-to-tray and confirm Quit from the tray still exits.  
   close-to-tray যোগ করে দেখুন ট্রে থেকে Quit এখনও বন্ধ করে কিনা।

**Example 1 · উদাহরণ ১** (main.js)

```js
const { Tray, Menu, globalShortcut } = require('electron');
let tray; // keep a reference

app.whenReady().then(() => {
  tray = new Tray(path.join(__dirname, 'icon.png'));
  tray.setToolTip('My Notes');
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: 'Show', click: () => win.show() },
    { label: 'Quit', role: 'quit' }
  ]));

  globalShortcut.register('CommandOrControl+Shift+K', () => {
    win.isVisible() ? win.hide() : win.show();
  });
});

app.on('will-quit', () => globalShortcut.unregisterAll());
```

**Example 2 · উদাহরণ ২** (main.js)  
Close to tray: the X button hides the window, Quit really quits.  
ট্রেতে বন্ধ: X বাটন উইন্ডো লুকায়, Quit সত্যিই বন্ধ করে।

```js
let quitting = false;
app.on('before-quit', () => { quitting = true; });

win.on('close', (e) => {
  if (!quitting) {
    e.preventDefault();   // keep running in the tray
    win.hide();
  }
});

tray.on('click', () => (win.isVisible() ? win.hide() : win.show()));

const ok = globalShortcut.register('CommandOrControl+Shift+K', toggle);
if (!ok) console.warn('Shortcut is taken by another app');
```

**Flow · ফ্লো:** A global shortcut works even when another app has focus. · অন্য অ্যাপ ফোকাসে থাকলেও গ্লোবাল শর্টকাট কাজ করে।

```text
[user] Ctrl+Shift+K (যেকোনো জায়গায়)
   ↓
[OS / disk] OS hotkey (OS ধরে)
   ↓
[main] shortcut callback (চলে)
   ↓
[main] show() / hide() (বদলায়)
   ↓
[user] window toggles (উইন্ডো আসে/যায়)
```

**Under the hood · ভেতরের কথা**

On macOS name the tray image iconTemplate.png and the system recolours it for light and dark menu bars. globalShortcut.register returns false when another app already owns the key combination; check it and tell the user instead of failing silently.

macOS-এ ট্রে ছবির নাম iconTemplate.png দিলে সিস্টেম লাইট ও ডার্ক মেনু বারের জন্য রং বদলে নেয়। অন্য অ্যাপ আগেই কী-কম্বিনেশন নিলে globalShortcut.register false দেয়; চুপচাপ ব্যর্থ না হয়ে এটি যাচাই করে ব্যবহারকারীকে জানান।

**Try it · অনুশীলন:** Add a 16×16 or 32×32 icon.png, then make closing the window hide it to the tray instead of quitting.  
16×16 বা 32×32 icon.png যোগ করুন, তারপর উইন্ডো বন্ধ করলে অ্যাপ বন্ধ না হয়ে ট্রেতে লুকাবে এমন করুন।

---

### Day 20: Multiple windows · দিন ২০: একাধিক উইন্ডো

**Goal · লক্ষ্য:** Open child and modal windows and keep them in sync.  
চাইল্ড ও মোডাল উইন্ডো খুলুন এবং সিঙ্কে রাখুন।

**Key points · মূল বিষয়**

- parent + modal:true makes a settings window that blocks its parent.  
  parent + modal:true দিলে সেটিংস উইন্ডো প্যারেন্টকে আটকে রাখে।
- Windows never talk directly: renderer A → main → renderer B.  
  উইন্ডো সরাসরি কথা বলে না: রেন্ডারার A → মেইন → রেন্ডারার B।
- Every window needs the same webPreferences, including the preload.  
  প্রতিটি উইন্ডোর একই webPreferences লাগে, প্রিলোডসহ।

**Step by step · ধাপে ধাপে**

1. Create settings.html with a light / dark select.  
   light / dark select সহ settings.html বানান।
2. Open it as a modal child from a Settings button.  
   Settings বাটন থেকে এটি মোডাল চাইল্ড হিসেবে খুলুন।
3. Broadcast theme-changed to all windows and apply a class to body.  
   সব উইন্ডোতে theme-changed পাঠিয়ে body-তে ক্লাস দিন।
4. Optional: connect two normal windows with a MessageChannel and send chat messages.  
   ঐচ্ছিক: দুটি সাধারণ উইন্ডো MessageChannel দিয়ে যুক্ত করে চ্যাট বার্তা পাঠান।

**Example 1 · উদাহরণ ১** (main.js)

```js
function openSettings(parent) {
  const child = new BrowserWindow({
    parent, modal: true, width: 420, height: 320,
    webPreferences: { preload: path.join(__dirname, 'preload.js') }
  });
  child.loadFile('settings.html');
}

ipcMain.on('open-settings', (event) => {
  openSettings(BrowserWindow.fromWebContents(event.sender));
});

// settings window changed the theme → tell every window
ipcMain.on('theme-changed', (_event, theme) => {
  for (const w of BrowserWindow.getAllWindows()) {
    w.webContents.send('apply-theme', theme);
  }
});
```

**Example 2 · উদাহরণ ২** (main.js + preload.js + renderer.js)  
Let two windows talk directly with a MessageChannel; main only introduces them.  
MessageChannel দিয়ে দুই উইন্ডো সরাসরি কথা বলে; মেইন শুধু পরিচয় করিয়ে দেয়।

```js
// main.js — after both windows have finished loading
const { MessageChannelMain } = require('electron');
const { port1, port2 } = new MessageChannelMain();
winA.webContents.postMessage('port', null, [port1]);
winB.webContents.postMessage('port', null, [port2]);

// preload.js (both windows)
let port;
ipcRenderer.on('port', (event) => {
  port = event.ports[0];
  port.onmessage = (e) => window.postMessage({ peer: e.data }, '*');
});
contextBridge.exposeInMainWorld('peer', {
  send: (data) => port && port.postMessage(data)
});

// renderer.js
window.addEventListener('message', (e) => { if (e.data && e.data.peer) show(e.data.peer); });
window.peer.send('hello from the other window');
```

**Flow · ফ্লো:** Broadcast: one window changes a setting, every window updates. · সম্প্রচার: এক উইন্ডো সেটিং বদলায়, সব উইন্ডো আপডেট হয়।

```text
[renderer] settings: dark (বদলায়)
   ↓
[preload] send("theme-changed") (পাঠায়)
   ↓
[main] loop all windows (সবাইকে)
   ↓
[preload] on("apply-theme") (শোনে)
   ↓
[renderer] every window (সব বদলায়)
```

**Under the hood · ভেতরের কথা**

Routing through main is simple but every message makes two hops. For heavy traffic between two windows, main can create a MessageChannelMain and hand one port to each renderer; after that they talk directly and main is out of the loop.

মেইনের মাধ্যমে পাঠানো সহজ, কিন্তু প্রতিটি বার্তা দুটি ধাপ পার হয়। দুই উইন্ডোর মধ্যে ভারী আদান-প্রদানের জন্য মেইন একটি MessageChannelMain তৈরি করে প্রতিটি রেন্ডারারকে একটি port দিতে পারে; এরপর তারা সরাসরি কথা বলে, মেইন আর মাঝে থাকে না।

**Try it · অনুশীলন:** Build a settings window with a light/dark choice that changes the main window instantly.  
light/dark বাছাইসহ একটি সেটিংস উইন্ডো বানান যা মূল উইন্ডো সাথে সাথে বদলায়।

---

### Day 21: Project 3: notes editor · দিন ২১: প্রজেক্ট ৩: নোট এডিটর

**Goal · লক্ষ্য:** Combine menus, dialogs and files into a working editor.  
মেনু, ডায়ালগ ও ফাইল মিলিয়ে একটি কার্যকর এডিটর।

**Key points · মূল বিষয়**

- File menu: New, Open, Save, Save As, with shortcuts.  
  File মেনু: New, Open, Save, Save As, শর্টকাটসহ।
- Show the file name and an "unsaved" dot in the window title.  
  উইন্ডো টাইটেলে ফাইলের নাম ও "সেভ হয়নি" চিহ্ন দেখান।
- Ask before closing with unsaved changes.  
  সেভ না করা পরিবর্তন থাকলে বন্ধের আগে জিজ্ঞেস করুন।

**Step by step · ধাপে ধাপে**

1. Copy your day 17 project to notes-editor.  
   দিন ১৭-র প্রজেক্ট notes-editor নামে কপি করুন।
2. Add the File menu from day 15 wired to open / save.  
   দিন ১৫-র File মেনু open / save-এ যুক্ত করুন।
3. Track dirty in the renderer and report it with set-dirty.  
   রেন্ডারারে dirty রাখুন এবং set-dirty দিয়ে জানান।
4. Add the close guard and test all three buttons.  
   close guard যোগ করে তিনটি বাটনই পরীক্ষা করুন।
5. Show the file name in the window title.  
   উইন্ডো টাইটেলে ফাইলের নাম দেখান।

**Example 1 · উদাহরণ ১** (renderer.js)

```js
const editor = document.getElementById('editor');
const status = document.getElementById('status');
let dirty = false;

editor.addEventListener('input', () => { dirty = true; status.textContent = '● unsaved'; });

document.getElementById('open').onclick = async () => {
  const file = await window.api.openFile();
  if (file) { editor.value = file.text; dirty = false; status.textContent = file.path; }
};

document.addEventListener('keydown', async (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 's') {
    e.preventDefault();
    if (await window.api.saveFile(editor.value)) { dirty = false; status.textContent = 'Saved'; }
  }
});
```

**Example 2 · উদাহরণ ২** (main.js)  
Ask "Save changes?" when the user closes with unsaved work.  
সেভ না করা কাজসহ বন্ধ করলে "পরিবর্তন সেভ করবেন?" জিজ্ঞেস করুন।

```js
let dirty = false;
ipcMain.on('set-dirty', (_e, value) => {
  dirty = Boolean(value);
  if (process.platform === 'darwin') win.setDocumentEdited(dirty);  // macOS only
});

win.on('close', (e) => {
  if (!dirty) return;
  // sync is fine here: "close" must decide immediately
  const choice = dialog.showMessageBoxSync(win, {
    type: 'question', message: 'Save changes before closing?',
    buttons: ['Save', "Don't save", 'Cancel'], defaultId: 0, cancelId: 2
  });
  if (choice === 2) e.preventDefault();                 // Cancel
  if (choice === 0) { e.preventDefault(); win.webContents.send('save-then-close'); }
});
// after saving, the renderer calls api.closeNow(): main sets dirty = false and win.close()
```

**Flow · ফ্লো:** The unsaved-changes guard spans both processes. · "সেভ হয়নি" সুরক্ষা দুই প্রসেস জুড়ে কাজ করে।

```text
[user] edits text (লেখে)
   ↓
[renderer] dirty = true (চিহ্ন)
   ↓
[preload] send("set-dirty") (জানায়)
   ↓
[main] close → ask (জিজ্ঞেস)
   ↓
[OS / disk] Save dialog (সেভ ডায়ালগ)
```

**Under the hood · ভেতরের কথা**

Main cannot read the renderer's dirty variable, so the renderer reports it ("set-dirty", true). In main, handle the window's "close" event: if dirty, preventDefault(), ask with showMessageBox, then close for real. On macOS win.setDocumentEdited(true) also shows the native unsaved dot.

মেইন রেন্ডারারের dirty ভ্যারিয়েবল পড়তে পারে না, তাই রেন্ডারার তা জানায় ("set-dirty", true)। মেইনে উইন্ডোর "close" ইভেন্ট ধরুন: dirty হলে preventDefault() দিয়ে showMessageBox-এ জিজ্ঞেস করুন, তারপর সত্যিই বন্ধ করুন। macOS-এ win.setDocumentEdited(true) নেটিভ "সেভ হয়নি" চিহ্নও দেখায়।

**Try it · অনুশীলন:** Hook the File menu items from day 15 to the same functions with webContents.send, so menu and buttons do the same thing.  
দিন ১৫-র File মেনুর আইটেমগুলো webContents.send দিয়ে একই ফাংশনে যুক্ত করুন, যাতে মেনু ও বাটন একই কাজ করে।

#### Complete source code: notes-editor · সম্পূর্ণ সোর্স কোড

A full editor: New, Open, Save, Save As from the menu or toolbar, safe saving, and a prompt before closing with unsaved work.  
পূর্ণ এডিটর: মেনু বা টুলবার থেকে New, Open, Save, Save As, নিরাপদ সেভ, এবং সেভ না করে বন্ধ করলে সতর্কতা।

`notes-editor/package.json`

```json
{
  "name": "notes-editor",
  "version": "1.0.0",
  "description": "Project 3 of Electron in 30 days: a text editor with menus, dialogs and safe saving",
  "main": "main.js",
  "scripts": {
    "start": "electron ."
  },
  "devDependencies": {
    "electron": "^45.7.0"
  }
}
```

`notes-editor/main.js`

```js
const { app, BrowserWindow, ipcMain, dialog, Menu } = require('electron');
const path = require('node:path');
const fs = require('node:fs/promises');

let win = null;
let currentPath = null;  // file on disk, or null for "Untitled"
let dirty = false;       // unsaved changes?

function updateTitle() {
  const name = currentPath ? path.basename(currentPath) : 'Untitled';
  win.setTitle((dirty ? '● ' : '') + name + ' — Notes Editor');
  if (process.platform === 'darwin') win.setDocumentEdited(dirty);
}

// write to a temp file, then rename: a crash can never leave half a file
async function atomicWrite(file, text) {
  const tmp = file + '.tmp';
  await fs.writeFile(tmp, text, 'utf8');
  await fs.rename(tmp, file);
  app.addRecentDocument(file);
}

async function okToDiscard() {
  if (!dirty) return true;
  const { response } = await dialog.showMessageBox(win, {
    type: 'warning',
    buttons: ['Discard changes', 'Cancel'],
    defaultId: 1,
    cancelId: 1,
    message: 'You have unsaved changes. Discard them?'
  });
  return response === 0;
}

ipcMain.handle('file:new', async () => {
  if (!(await okToDiscard())) return false;
  currentPath = null;
  dirty = false;
  updateTitle();
  return true;
});

ipcMain.handle('file:open', async () => {
  if (!(await okToDiscard())) return null;
  const { canceled, filePaths } = await dialog.showOpenDialog(win, {
    properties: ['openFile'],
    filters: [{ name: 'Text', extensions: ['txt', 'md'] }]
  });
  if (canceled) return null;
  currentPath = filePaths[0];
  const text = await fs.readFile(currentPath, 'utf8');
  dirty = false;
  updateTitle();
  return { path: currentPath, text };
});

ipcMain.handle('file:save', async (_event, text, saveAs) => {
  if (!currentPath || saveAs) {
    const { canceled, filePath } = await dialog.showSaveDialog(win, {
      defaultPath: currentPath || path.join(app.getPath('documents'), 'note.md'),
      filters: [
        { name: 'Markdown', extensions: ['md'] },
        { name: 'Text', extensions: ['txt'] }
      ]
    });
    if (canceled) return null;
    currentPath = filePath;
  }
  await atomicWrite(currentPath, String(text));
  dirty = false;
  updateTitle();
  return currentPath;
});

ipcMain.on('file:dirty', (_event, value) => {
  dirty = Boolean(value);
  updateTitle();
});

ipcMain.on('app:close-now', () => {
  dirty = false;
  win.close();
});

ipcMain.on('context-menu', (event) => {
  Menu.buildFromTemplate([
    { role: 'cut' }, { role: 'copy' }, { role: 'paste' },
    { type: 'separator' },
    { role: 'selectAll' }
  ]).popup({ window: BrowserWindow.fromWebContents(event.sender) });
});

function buildMenu() {
  const send = (action) => () => win.webContents.send('menu', action);
  const isMac = process.platform === 'darwin';
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    ...(isMac ? [{ role: 'appMenu' }] : []),
    { label: 'File', submenu: [
      { label: 'New', accelerator: 'CmdOrCtrl+N', click: send('new') },
      { label: 'Open…', accelerator: 'CmdOrCtrl+O', click: send('open') },
      { label: 'Save', accelerator: 'CmdOrCtrl+S', click: send('save') },
      { label: 'Save As…', accelerator: 'CmdOrCtrl+Shift+S', click: send('save-as') },
      { type: 'separator' },
      isMac ? { role: 'close' } : { role: 'quit' }
    ] },
    { role: 'editMenu' },
    { role: 'viewMenu' }
  ]));
}

function createWindow() {
  win = new BrowserWindow({
    width: 900,
    height: 640,
    show: false,
    backgroundColor: '#ffffff',
    webPreferences: { preload: path.join(__dirname, 'preload.js') }
  });

  // ask before closing with unsaved work
  win.on('close', (e) => {
    if (!dirty) return;
    // sync is fine here: "close" must decide immediately
    const choice = dialog.showMessageBoxSync(win, {
      type: 'question',
      message: 'Save changes before closing?',
      buttons: ['Save', "Don't save", 'Cancel'],
      defaultId: 0,
      cancelId: 2
    });
    if (choice === 2) e.preventDefault();
    if (choice === 0) {
      e.preventDefault();
      win.webContents.send('save-then-close');
    }
  });

  win.on('closed', () => { win = null; });
  win.once('ready-to-show', () => win.show());
  win.loadFile(path.join(__dirname, 'index.html'));
  updateTitle();
}

app.whenReady().then(() => {
  buildMenu();
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
```

`notes-editor/preload.js`

```js
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  newFile: () => ipcRenderer.invoke('file:new'),
  openFile: () => ipcRenderer.invoke('file:open'),
  saveFile: (text, saveAs) => ipcRenderer.invoke('file:save', text, saveAs),
  setDirty: (value) => ipcRenderer.send('file:dirty', value),
  closeNow: () => ipcRenderer.send('app:close-now'),
  onMenu: (callback) => ipcRenderer.on('menu', (_event, action) => callback(action)),
  onSaveThenClose: (callback) => ipcRenderer.on('save-then-close', () => callback())
});

// right-click anywhere: ask main for a native context menu
window.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  ipcRenderer.send('context-menu');
});
```

`notes-editor/index.html`

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta http-equiv="Content-Security-Policy"
        content="default-src 'self'; script-src 'self'; style-src 'self'">
  <link rel="stylesheet" href="styles.css">
  <title>Notes Editor</title>
</head>
<body>
  <header class="toolbar">
    <button data-action="new">New</button>
    <button data-action="open">Open…</button>
    <button data-action="save" class="primary">Save</button>
    <span id="file">Untitled</span>
  </header>

  <textarea id="editor" spellcheck="true"
            placeholder="Start typing… লেখা শুরু করুন…"></textarea>

  <footer class="status">
    <span id="stats">0 words · 0 characters</span>
    <span id="dirty">● unsaved</span>
  </footer>

  <script src="renderer.js"></script>
</body>
</html>
```

`notes-editor/styles.css`

```css
* { box-sizing: border-box; }

:root { color-scheme: light dark; }

body {
  margin: 0;
  height: 100vh;
  display: grid;
  grid-template-rows: auto 1fr auto;
  font-family: system-ui, 'Hind Siliguri', sans-serif;
  background: Canvas;
  color: CanvasText;
}

.toolbar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-bottom: 1px solid #8884;
}

button {
  height: 34px;
  padding: 0 14px;
  border: 1px solid #8886;
  border-radius: 8px;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
button:hover { background: #8882; }
button.primary { background: #00463c; border-color: #00463c; color: #fff; }

#file {
  margin-left: 8px;
  opacity: .7;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

#editor {
  width: 100%;
  border: 0;
  outline: 0;
  resize: none;
  padding: 20px 24px;
  font: 16px/1.6 ui-monospace, Consolas, 'Hind Siliguri', monospace;
  background: transparent;
  color: inherit;
}

.status {
  display: flex;
  justify-content: space-between;
  padding: 6px 14px;
  font-size: 13px;
  border-top: 1px solid #8884;
  opacity: .8;
}

#dirty { visibility: hidden; color: #ff6f59; }
body.dirty #dirty { visibility: visible; }
```

`notes-editor/renderer.js`

```js
const editor = document.getElementById('editor');
const fileName = document.getElementById('file');
const stats = document.getElementById('stats');
let dirty = false;

function setDirty(value) {
  if (dirty === value) return;
  dirty = value;
  window.api.setDirty(value);              // main shows ● in the title
  document.body.classList.toggle('dirty', value);
}

function updateStats() {
  const text = editor.value.trim();
  const words = text ? text.split(/\s+/).length : 0;
  stats.textContent = words + ' words · ' + editor.value.length + ' characters';
}

function finishSave(savedPath) {
  if (!savedPath) return false;            // user cancelled the dialog
  fileName.textContent = savedPath;
  setDirty(false);
  return true;
}

const actions = {
  async new() {
    if (!(await window.api.newFile())) return;
    editor.value = '';
    fileName.textContent = 'Untitled';
    setDirty(false);
    updateStats();
    editor.focus();
  },
  async open() {
    const file = await window.api.openFile();
    if (!file) return;
    editor.value = file.text;
    fileName.textContent = file.path;
    setDirty(false);
    updateStats();
  },
  async save() {
    return finishSave(await window.api.saveFile(editor.value, false));
  },
  async 'save-as'() {
    return finishSave(await window.api.saveFile(editor.value, true));
  }
};

// toolbar buttons and menu items run the same actions
for (const button of document.querySelectorAll('[data-action]')) {
  button.addEventListener('click', () => actions[button.dataset.action]());
}
window.api.onMenu((action) => actions[action] && actions[action]());

// main asked us to save because the user chose "Save" while closing
window.api.onSaveThenClose(async () => {
  if (await actions.save()) window.api.closeNow();
});

editor.addEventListener('input', () => {
  setDirty(true);
  updateStats();
});

editor.focus();
```

---

### Week 3 quiz · সপ্তাহ ৩ কুইজ

1. Why keep the Tray in a variable outside the function? · Tray-কে ফাংশনের বাইরের ভ্যারিয়েবলে কেন রাখবেন?
   - a) So it is not garbage-collected · যাতে garbage-collect না হয়
   - b) To make it faster · দ্রুত করতে
   - c) Windows requires it · Windows তা চায়

   **Answer · উত্তর:** a) With no reference left, JavaScript frees the object and the icon disappears. · কোনো রেফারেন্স না থাকলে JavaScript অবজেক্টটি মুছে ফেলে, আইকনও হারিয়ে যায়।

2. How do two windows exchange data? · দুটি উইন্ডো কীভাবে ডেটা আদান-প্রদান করে?
   - a) They call each other directly · সরাসরি একে অপরকে ডাকে
   - b) Through main, or a MessageChannel main sets up · মেইনের মাধ্যমে, বা মেইনের তৈরি MessageChannel দিয়ে
   - c) They cannot · পারে না

   **Answer · উত্তর:** b) Renderers are separate processes; main is the switchboard. · রেন্ডারারগুলো আলাদা প্রসেস; মেইন হলো সুইচবোর্ড।

3. Who should choose the path when saving a file? · ফাইল সেভের পাথ কে বাছবে?
   - a) The renderer, sent over IPC · রেন্ডারার, IPC দিয়ে পাঠিয়ে
   - b) Main, through a save dialog · মেইন, সেভ ডায়ালগ দিয়ে
   - c) Always __dirname · সবসময় __dirname

   **Answer · উত্তর:** b) If the renderer picks paths, a bug there could overwrite any file. · রেন্ডারার পাথ বাছলে সেখানের বাগ যেকোনো ফাইল মুছে লিখে ফেলতে পারে।

---

## Week 4: Data, security and shipping · সপ্তাহ ৪: ডেটা, নিরাপত্তা ও প্রকাশ

Store data properly, lock the app down, debug, test and build an installer.  
ডেটা ঠিকভাবে রাখা, অ্যাপ সুরক্ষিত করা, ডিবাগ, টেস্ট এবং ইনস্টলার তৈরি।

*Days 22–28 · about 12 hours · দিন ২২–২৮ · প্রায় ১২ ঘণ্টা*

### Day 22: Saving settings in userData · দিন ২২: userData-তে সেটিংস সংরক্ষণ

**Goal · লক্ষ্য:** Store preferences in the right folder as JSON.  
সঠিক ফোল্ডারে JSON হিসেবে পছন্দ সংরক্ষণ করুন।

**Key points · মূল বিষয়**

- app.getPath('userData') is per user and per app, and survives updates.  
  app.getPath('userData') প্রতি ব্যবহারকারী ও অ্যাপের জন্য আলাদা, আপডেটের পরও থাকে।
- Merge saved values over defaults so new settings appear after an update.  
  ডিফল্টের উপর সেভ করা মান মেশান, যাতে আপডেটে নতুন সেটিং যোগ হয়।
- A missing or broken file should fall back to defaults, never crash.  
  ফাইল না থাকলে বা নষ্ট হলে ডিফল্টে ফিরবে, ক্র্যাশ করবে না।

**Step by step · ধাপে ধাপে**

1. Find your userData folder: console.log(app.getPath("userData")).  
   userData ফোল্ডার খুঁজুন: console.log(app.getPath("userData"))।
2. Write loadSettings and saveSettings with defaults.  
   ডিফল্টসহ loadSettings ও saveSettings লিখুন।
3. Expose get / set and connect them to the settings window from day 20.  
   get / set দিয়ে দিন ২০-র সেটিংস উইন্ডোর সাথে যুক্ত করুন।
4. Set nativeTheme.themeSource and see prefers-color-scheme follow it.  
   nativeTheme.themeSource সেট করে দেখুন prefers-color-scheme তা অনুসরণ করে।

**Example 1 · উদাহরণ ১** (main.js)

```js
const file = path.join(app.getPath('userData'), 'settings.json');
const defaults = { theme: 'system', fontSize: 16 };

async function loadSettings() {
  try {
    return { ...defaults, ...JSON.parse(await fs.readFile(file, 'utf8')) };
  } catch {
    return { ...defaults };
  }
}

async function saveSettings(s) {
  await fs.writeFile(file, JSON.stringify(s, null, 2));
}

ipcMain.handle('settings:get', loadSettings);
ipcMain.handle('settings:set', (_event, s) => saveSettings({ ...defaults, ...s }));
```

**Example 2 · উদাহরণ ২** (main.js)  
Follow the system theme with nativeTheme, and queue writes so saves never overlap.  
nativeTheme দিয়ে সিস্টেম থিম অনুসরণ, আর লেখা সারিতে রাখুন যাতে সেভ একসাথে না হয়।

```js
const { nativeTheme } = require('electron');

let queue = Promise.resolve();
function saveSettings(s) {
  queue = queue.catch(() => {}).then(() =>
    fs.writeFile(file, JSON.stringify(s, null, 2)));
  return queue;
}

ipcMain.handle('settings:set', async (_event, s) => {
  const next = { ...defaults, ...s };
  nativeTheme.themeSource = next.theme;   // 'system' | 'light' | 'dark'
  await saveSettings(next);
  return next;
});
```

**Flow · ফ্লো:** Settings load once at start and flow to the page on request. · সেটিংস শুরুতে একবার লোড হয় এবং চাইলে পেজে যায়।

```text
[main] app ready (শুরু)
   ↓
[OS / disk] settings.json (ডিস্ক থেকে)
   ↓
[main] merge defaults (মেশায়)
   ↓
[renderer] settings:get (চায়)
   ↓
[renderer] apply theme (প্রয়োগ)
```

| `app.getPath()` | Windows example · Windows উদাহরণ | Store here · এখানে রাখুন |
| --- | --- | --- |
| `'userData'` | `%APPDATA%\my-electron-app` | Settings, database, cache · সেটিংস, ডেটাবেস, ক্যাশ |
| `'documents'` | `C:\Users\you\Documents` | Files the user saves on purpose · ব্যবহারকারীর নিজের ফাইল |
| `'downloads'` | `C:\Users\you\Downloads` | Exports and downloads · এক্সপোর্ট ও ডাউনলোড |
| `'temp'` | `%TEMP%` | Throw-away files · অস্থায়ী ফাইল |
| `__dirname` | Inside the app (read-only once packaged) · অ্যাপের ভেতরে (প্যাকেজের পর শুধু পড়া যায়) | Never write here · এখানে কখনো লিখবেন না |

**Under the hood · ভেতরের কথা**

Two quick saves can overlap and the slower one wins with stale data. Keep one write at a time by chaining them on a Promise (queue = queue.then(() => write(s))). The electron-store package does this, plus schema checks and migrations, if you prefer a library.

দুটি দ্রুত সেভ একসাথে চললে ধীরটি পুরোনো ডেটা দিয়ে জিতে যেতে পারে। একটি Promise-এ চেইন করে (queue = queue.then(() => write(s))) একবারে একটি লেখা রাখুন। লাইব্রেরি পছন্দ করলে electron-store প্যাকেজ এটি করে, সাথে schema যাচাই ও migration।

**Try it · অনুশীলন:** Save the theme and font size from your day 20 settings window and open settings.json in the userData folder to check it.  
দিন ২০-র সেটিংস উইন্ডো থেকে থিম ও ফন্ট সাইজ সেভ করুন এবং userData ফোল্ডারে settings.json খুলে যাচাই করুন।

---

### Day 23: A local database with SQLite · দিন ২৩: SQLite দিয়ে লোকাল ডেটাবেস

**Goal · লক্ষ্য:** Store many records with a real database.  
আসল ডেটাবেসে অনেক রেকর্ড রাখুন।

**Key points · মূল বিষয়**

- better-sqlite3 is a native module: it must be rebuilt for Electron's version of Node.  
  better-sqlite3 একটি নেটিভ মডিউল: Electron-এর Node ভার্সনের জন্য আবার build করতে হয়।
- Always use ? placeholders, never string concatenation, to avoid SQL injection.  
  SQL injection এড়াতে সবসময় ? প্লেসহোল্ডার দিন, স্ট্রিং জোড়া নয়।
- The database file lives in userData, next to settings.json.  
  ডেটাবেস ফাইল থাকে userData-তে, settings.json-এর পাশে।

**Step by step · ধাপে ধাপে**

1. Install better-sqlite3 and run electron-rebuild.  
   better-sqlite3 ইনস্টল করে electron-rebuild চালান।
2. Create the table at startup and enable WAL mode.  
   শুরুতে টেবিল বানান এবং WAL mode চালু করুন।
3. Add notes:add, notes:list and notes:search handlers.  
   notes:add, notes:list ও notes:search হ্যান্ডলার যোগ করুন।
4. Build a sidebar list with a search box that filters as you type.  
   লেখার সাথে সাথে ফিল্টার হয় এমন সার্চ বক্সসহ সাইডবার তালিকা বানান।

**Example 1 · উদাহরণ ১** (terminal + main.js)

```bash
# terminal
npm install better-sqlite3
npm install --save-dev @electron/rebuild
npx electron-rebuild

// main.js
const Database = require('better-sqlite3');
const db = new Database(path.join(app.getPath('userData'), 'notes.db'));
db.exec('CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY, title TEXT, body TEXT, created TEXT)');

ipcMain.handle('notes:add', (_e, title, body) =>
  db.prepare('INSERT INTO notes (title, body, created) VALUES (?, ?, ?)')
    .run(String(title), String(body), new Date().toISOString()).lastInsertRowid);

ipcMain.handle('notes:list', () =>
  db.prepare('SELECT id, title, created FROM notes ORDER BY id DESC').all());
```

**Example 2 · উদাহরণ ২** (main.js)  
Search notes, and import many at once inside a transaction.  
নোট খোঁজা, আর transaction-এর ভেতরে একসাথে অনেক নোট ইমপোর্ট।

```js
const search = db.prepare(
  'SELECT id, title FROM notes WHERE title LIKE ? OR body LIKE ? ORDER BY id DESC LIMIT 50');

ipcMain.handle('notes:search', (_event, q) => {
  const like = '%' + String(q).slice(0, 100) + '%';
  return search.all(like, like);
});

// a transaction is all-or-nothing, and far faster for many rows
const insert = db.prepare('INSERT INTO notes (title, body, created) VALUES (?, ?, ?)');
const importMany = db.transaction((notes) => {
  for (const n of notes) insert.run(n.title, n.body, new Date().toISOString());
});
importMany([{ title: 'Hello', body: 'First note' }, { title: 'Ideas', body: '…' }]);
```

**Flow · ফ্লো:** Adding a note: from a button to a row in SQLite. · নোট যোগ: বাটন থেকে SQLite-এর একটি সারি পর্যন্ত।

```text
[renderer] api.addNote() (অনুরোধ)
   ↓
[preload] invoke("notes:add") (পাঠায়)
   ↓
[main] prepared INSERT (নিরাপদ SQL)
   ↓
[OS / disk] notes.db (ডিস্কে)
   ↓
[renderer] new id (id ফেরত)
```

**Under the hood · ভেতরের কথা**

A native module is compiled C++ tied to one Node ABI. Electron's ABI differs from your system Node, so without a rebuild you get "was compiled against a different Node.js version". better-sqlite3 is synchronous: fast for small queries, but run db.pragma('journal_mode = WAL') and move big jobs off the main process.

নেটিভ মডিউল হলো একটি নির্দিষ্ট Node ABI-র জন্য কম্পাইল করা C++। Electron-এর ABI আপনার সিস্টেম Node থেকে আলাদা, তাই rebuild ছাড়া "was compiled against a different Node.js version" ত্রুটি পাবেন। better-sqlite3 synchronous: ছোট query-তে দ্রুত, তবে db.pragma('journal_mode = WAL') চালান এবং বড় কাজ মেইন প্রসেস থেকে সরান।

**Try it · অনুশীলন:** Add notes:delete and notes:update handlers and show the list in the sidebar of your editor.  
notes:delete ও notes:update হ্যান্ডলার যোগ করুন এবং এডিটরের সাইডবারে তালিকা দেখান।

---

### Day 24: Security checklist · দিন ২৪: নিরাপত্তা চেকলিস্ট

**Goal · লক্ষ্য:** Lock the app down so a bug in the page cannot harm the computer.  
অ্যাপ সুরক্ষিত করুন যাতে পেজের কোনো বাগ কম্পিউটারের ক্ষতি করতে না পারে।

**Key points · মূল বিষয়**

- The safe defaults are already on since Electron 20: keep them, and write them out so nobody turns them off.  
  Electron 20 থেকে নিরাপদ ডিফল্ট চালু আছে: রাখুন, এবং লিখে দিন যাতে কেউ বন্ধ না করে।
- Open outside links in the browser and block navigation away from your files.  
  বাইরের লিংক ব্রাউজারে খুলুন এবং আপনার ফাইল ছেড়ে অন্য পেজে যাওয়া বন্ধ করুন।
- Validate every IPC message in main (day 13).  
  মেইনে প্রতিটি IPC বার্তা যাচাই করুন (দিন ১৩)।

**Step by step · ধাপে ধাপে**

1. Write out contextIsolation, nodeIntegration and sandbox explicitly.  
   contextIsolation, nodeIntegration ও sandbox স্পষ্টভাবে লিখুন।
2. Add setWindowOpenHandler and will-navigate.  
   setWindowOpenHandler ও will-navigate যোগ করুন।
3. Add isTrusted() to every handler that changes data.  
   ডেটা বদলায় এমন প্রতিটি হ্যান্ডলারে isTrusted() দিন।
4. Paste `<img src=x onerror=alert(1)>` into a note and confirm nothing runs.  
   একটি নোটে `<img src=x onerror=alert(1)>` পেস্ট করে দেখুন কিছুই চলে না।

**Example 1 · উদাহরণ ১** (main.js)

```js
const { shell } = require('electron');

const win = new BrowserWindow({
  webPreferences: {
    preload: path.join(__dirname, 'preload.js'),
    contextIsolation: true,  // default since Electron 12
    nodeIntegration: false,  // default since Electron 5
    sandbox: true            // default since Electron 20
  }
});

// links with target=_blank open in the real browser
win.webContents.setWindowOpenHandler(({ url }) => {
  if (url.startsWith('https://')) shell.openExternal(url);
  return { action: 'deny' };
});

// never let the window navigate away from your app
win.webContents.on('will-navigate', (event) => event.preventDefault());
```

**Example 2 · উদাহরণ ২** (main.js)  
Check who sent each message, and refuse every browser permission you do not use.  
কে বার্তা পাঠাল যাচাই করুন, আর অব্যবহৃত সব ব্রাউজার অনুমতি প্রত্যাখ্যান করুন।

```js
const { session } = require('electron');

function isTrusted(event) {
  return new URL(event.senderFrame.url).protocol === 'file:';
}

ipcMain.handle('notes:delete', (event, id) => {
  if (!isTrusted(event)) throw new Error('untrusted sender');
  if (!Number.isInteger(id)) throw new Error('bad id');
  return db.prepare('DELETE FROM notes WHERE id = ?').run(id).changes;
});

app.whenReady().then(() => {
  // camera, microphone, location, notifications...: deny unless you need them
  session.defaultSession.setPermissionRequestHandler((_wc, _perm, callback) => callback(false));
});
```

**Flow · ফ্লো:** A malicious note has to get past every layer, and fails at each one. · ক্ষতিকর নোটকে প্রতিটি স্তর পার হতে হয়, এবং প্রতিটিতেই ব্যর্থ হয়।

```text
[OS / disk] evil note text (ক্ষতিকর লেখা)
   ↓
[renderer] CSP blocks it (CSP আটকায়)
   ↓
[renderer] sandbox: no Node (Node নেই)
   ↓
[preload] only saveNote() (সীমিত API)
   ↓
[main] validate → reject (বাতিল)
```

> **Diagram:** Each layer assumes the one above it failed. An attacker must break all five to reach the user's files.  
> প্রতিটি স্তর ধরে নেয় উপরেরটি ব্যর্থ হয়েছে। ব্যবহারকারীর ফাইলে পৌঁছাতে আক্রমণকারীকে পাঁচটিই ভাঙতে হবে।

| Rule · নিয়ম | Do · করুন | Never · কখনো না |
| --- | --- | --- |
| Node in renderer · রেন্ডারারে Node | `nodeIntegration: false` | Turn it on to "make require work" · require চালাতে এটি চালু করা |
| Bridge · সেতু | Expose `saveNote(text)` · `saveNote(text)` দিন | Expose `ipcRenderer` or `fs` itself · পুরো `ipcRenderer` বা `fs` দেওয়া |
| File paths · ফাইল পাথ | Main picks paths via dialog · ডায়ালগ দিয়ে মেইন পাথ বাছে | Write to any path the renderer sends · রেন্ডারারের দেওয়া যেকোনো পাথে লেখা |
| Links · লিংক | for https only · শুধু https-এর জন্য | Load remote sites in your window · নিজের উইন্ডোতে বাইরের সাইট লোড |
| Updates · আপডেট | Stay on a supported Electron version · সাপোর্টেড Electron ভার্সনে থাকুন | Ship an old Chromium for years · বছরের পর বছর পুরনো Chromium |

**Under the hood · ভেতরের কথা**

Why it matters: with nodeIntegration on, one cross-site-scripting bug lets a stranger's text call require('child_process') and run programs on the user's PC. For extra hardening, @electron/fuses can switch off features such as RunAsNode inside the packaged binary itself.

কেন জরুরি: nodeIntegration চালু থাকলে একটি XSS বাগ দিয়েই অপরিচিত কারো লেখা require('child_process') ডেকে ব্যবহারকারীর PC-তে প্রোগ্রাম চালাতে পারে। আরও সুরক্ষার জন্য @electron/fuses প্যাকেজ করা বাইনারির ভেতরেই RunAsNode-এর মতো ফিচার বন্ধ করতে পারে।

**Try it · অনুশীলন:** Go through the checklist table against your notes app and fix every "Never" you find.  
চেকলিস্ট টেবিল মিলিয়ে আপনার নোট অ্যাপ দেখুন এবং যত "কখনো না" পাবেন সব ঠিক করুন।

---

### Day 25: Debugging the main process · দিন ২৫: মেইন প্রসেস ডিবাগ করা

**Goal · লক্ষ্য:** Set breakpoints in main.js from VS Code.  
VS Code থেকে main.js-এ breakpoint দিন।

**Key points · মূল বিষয়**

- Renderer bugs: DevTools. Main bugs: VS Code debugger or Chrome at chrome://inspect.  
  রেন্ডারার বাগ: DevTools। মেইন বাগ: VS Code ডিবাগার বা chrome://inspect।
- Add this launch.json, press F5 and the app starts paused on your breakpoints.  
  এই launch.json যোগ করে F5 চাপুন, অ্যাপ আপনার breakpoint-এ থামবে।
- Catch crashes: listen to render-process-gone and process.on('uncaughtException').  
  ক্র্যাশ ধরুন: render-process-gone ও process.on('uncaughtException') শুনুন।

**Step by step · ধাপে ধাপে**

1. Create .vscode/launch.json from the code above.  
   উপরের কোড থেকে .vscode/launch.json বানান।
2. Set a breakpoint in a handler and press F5.  
   একটি হ্যান্ডলারে breakpoint দিয়ে F5 চাপুন।
3. Trigger it from the UI and inspect event and arguments.  
   UI থেকে চালিয়ে event ও আর্গুমেন্ট দেখুন।
4. Add the log file and find it in the logs folder.  
   লগ ফাইল যোগ করে logs ফোল্ডারে খুঁজুন।

**Example 1 · উদাহরণ ১** (.vscode/launch.json)

```json
{
  "version": "0.2.0",
  "configurations": [{
    "name": "Debug Main Process",
    "type": "node",
    "request": "launch",
    "cwd": "${workspaceFolder}",
    "runtimeExecutable": "${workspaceFolder}/node_modules/.bin/electron",
    "windows": {
      "runtimeExecutable": "${workspaceFolder}/node_modules/.bin/electron.cmd"
    },
    "args": ["."],
    "outputCapture": "std"
  }]
}
```

**Example 2 · উদাহরণ ২** (main.js + package.json)  
Write a log file users can send you, and debug from Chrome without VS Code.  
ব্যবহারকারী পাঠাতে পারে এমন লগ ফাইল লিখুন, আর VS Code ছাড়া Chrome থেকে ডিবাগ করুন।

```js
// main.js
const logFile = path.join(app.getPath('logs'), 'main.log');
function log(...parts) {
  const line = new Date().toISOString() + ' ' + parts.join(' ') + '\n';
  fs.appendFile(logFile, line, () => {});
}
process.on('uncaughtException', (err) => log('CRASH', err.stack));
log('started', app.getVersion());

// package.json — then open chrome://inspect in Chrome and click "inspect"
"scripts": { "debug": "electron --inspect=9229 ." }
```

**Flow · ফ্লো:** The debugging loop for the main process. · মেইন প্রসেস ডিবাগের চক্র।

```text
[tool] F5 in VS Code (শুরু)
   ↓
[main] electron --inspect (ডিবাগ মোড)
   ↓
[main] breakpoint hit (থামে)
   ↓
[tool] inspect variables (দেখুন)
   ↓
[main] step / continue (চালিয়ে যান)
```

**Under the hood · ভেতরের কথা**

When a page dies, webContents emits "render-process-gone" with details.reason such as "crashed", "oom" or "killed": log it and offer to reload. Electron's crashReporter module can also collect minidumps from real users so you can debug crashes you never saw yourself.

পেজ বন্ধ হয়ে গেলে webContents "render-process-gone" দেয়, details.reason-এ থাকে "crashed", "oom" বা "killed": লগ করুন এবং reload করার সুযোগ দিন। Electron-এর crashReporter মডিউল আসল ব্যবহারকারীদের কাছ থেকে minidump সংগ্রহ করতে পারে, যাতে নিজে না দেখা ক্র্যাশও ডিবাগ করা যায়।

**Try it · অনুশীলন:** Put a breakpoint in your notes:add handler, add a note from the UI and inspect the arguments in VS Code.  
notes:add হ্যান্ডলারে breakpoint দিন, UI থেকে নোট যোগ করে VS Code-এ আর্গুমেন্ট দেখুন।

---

### Day 26: Automated tests with Playwright · দিন ২৬: Playwright দিয়ে স্বয়ংক্রিয় টেস্ট

**Goal · লক্ষ্য:** Write a test that launches the real app and clicks through it.  
আসল অ্যাপ চালু করে ক্লিক করে দেখে এমন টেস্ট লিখুন।

**Key points · মূল বিষয়**

- Playwright can launch Electron, get the first window and drive it like a browser page.  
  Playwright Electron চালু করে, প্রথম উইন্ডো নিয়ে ব্রাউজার পেজের মতো চালাতে পারে।
- Test what the user sees: text, buttons, saved results.  
  ব্যবহারকারী যা দেখে তা টেস্ট করুন: লেখা, বাটন, সেভ করা ফল।
- Keep business logic in plain functions so you can unit-test it without Electron.  
  ব্যবসায়িক লজিক সাধারণ ফাংশনে রাখুন, যাতে Electron ছাড়াই unit-test করা যায়।

**Step by step · ধাপে ধাপে**

1. Install @playwright/test and create a tests folder.  
   @playwright/test ইনস্টল করে tests ফোল্ডার বানান।
2. Write the counter test and run npx playwright test.  
   কাউন্টার টেস্ট লিখে npx playwright test চালান।
3. Break the app on purpose and watch the test fail.  
   ইচ্ছা করে অ্যাপ ভেঙে টেস্ট ব্যর্থ হতে দেখুন।
4. Add the restart test with a temporary userData folder.  
   অস্থায়ী userData ফোল্ডারসহ রিস্টার্ট টেস্ট যোগ করুন।

**Example 1 · উদাহরণ ১** (tests/app.spec.js)

```js
// npm install --save-dev @playwright/test
// run: npx playwright test
const { test, expect, _electron: electron } = require('@playwright/test');

test('counter increases when + is clicked', async () => {
  const app = await electron.launch({ args: ['.'] });
  const window = await app.firstWindow();

  await expect(window.locator('h1')).toHaveText('Welcome to Electron!');
  await window.click('#plus');
  await expect(window.locator('#count')).toHaveText('1');

  await app.close();
});
```

**Example 2 · উদাহরণ ২** (main.js + tests/notes.spec.js)  
Prove a note survives a restart, using a clean temporary data folder.  
পরিষ্কার অস্থায়ী ডেটা ফোল্ডার দিয়ে প্রমাণ করুন নোট রিস্টার্টের পরও থাকে।

```js
// main.js — at the very top, before app is ready
if (process.env.APP_USER_DATA) app.setPath('userData', process.env.APP_USER_DATA);

// tests/notes.spec.js
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');

test('a saved note survives a restart', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'notes-'));
  const env = { ...process.env, APP_USER_DATA: dir };

  let app = await electron.launch({ args: ['.'], env });
  let win = await app.firstWindow();
  await win.fill('#editor', 'hello');
  await win.click('#save');
  await app.close();

  app = await electron.launch({ args: ['.'], env });
  win = await app.firstWindow();
  await expect(win.locator('#editor')).toHaveValue('hello');
  await app.close();
});
```

**Flow · ফ্লো:** An end-to-end test drives the real app like a user would. · end-to-end টেস্ট ব্যবহারকারীর মতো আসল অ্যাপ চালায়।

```text
[tool] npx playwright test (চালু)
   ↓
[main] electron.launch() (অ্যাপ খোলে)
   ↓
[renderer] firstWindow() (উইন্ডো নেয়)
   ↓
[renderer] click + expect (যাচাই)
   ↓
[tool] pass / fail (রিপোর্ট)
```

**Under the hood · ভেতরের কথা**

Playwright also reaches into the main process: await app.evaluate(({ app }) => app.getPath('userData')) runs that function in main and returns the result. Use it to point tests at a temporary data folder so they never touch your real notes.

Playwright মেইন প্রসেসেও পৌঁছাতে পারে: await app.evaluate(({ app }) => app.getPath('userData')) ফাংশনটি মেইনে চালিয়ে ফল ফেরত দেয়। এটি দিয়ে টেস্টকে একটি অস্থায়ী ডেটা ফোল্ডারে চালান, যাতে আপনার আসল নোটে হাত না পড়ে।

**Try it · অনুশীলন:** Write a second test that types in the editor and checks that the status shows "● unsaved".  
দ্বিতীয় একটি টেস্ট লিখুন যা এডিটরে লিখে দেখে স্ট্যাটাসে "● unsaved" দেখায় কিনা।

---

### Day 27: Performance and memory · দিন ২৭: পারফরম্যান্স ও মেমরি

**Goal · লক্ষ্য:** Keep the app fast to start and smooth to use.  
অ্যাপ দ্রুত চালু ও মসৃণ রাখুন।

**Key points · মূল বিষয়**

- Any synchronous work in main freezes every window. Use async fs and avoid sendSync.  
  মেইনে যেকোনো synchronous কাজ সব উইন্ডো জমিয়ে দেয়। async fs ব্যবহার করুন, sendSync এড়ান।
- Move heavy CPU work to a utilityProcess or worker_threads.  
  ভারী CPU কাজ utilityProcess বা worker_threads-এ সরান।
- require heavy modules only when first needed; measure with app.getAppMetrics().  
  ভারী মডিউল প্রথম দরকারে require করুন; app.getAppMetrics() দিয়ে মাপুন।

**Step by step · ধাপে ধাপে**

1. Find one readFileSync or sendSync in your project and make it async.  
   প্রজেক্টে একটি readFileSync বা sendSync খুঁজে async করুন।
2. Log app.getAppMetrics() for a minute.  
   এক মিনিট app.getAppMetrics() লগ করুন।
3. Build the hash worker and hash a file of a few hundred MB.  
   hash worker বানিয়ে কয়েকশো MB-র একটি ফাইল hash করুন।
4. While it runs, type in the editor: it should stay smooth.  
   চলাকালীন এডিটরে লিখুন: মসৃণ থাকা উচিত।

**Example 1 · উদাহরণ ১** (main.js)

```js
// Bad: every window freezes while this runs
const data = fs.readFileSync(bigFile);

// Good: main stays responsive
const data2 = await fs.promises.readFile(bigFile);

// Memory per process, every 5 seconds
setInterval(() => {
  for (const m of app.getAppMetrics()) {
    console.log(m.type, m.pid, Math.round(m.memory.workingSetSize / 1024) + ' MB');
  }
}, 5000);
```

**Example 2 · উদাহরণ ২** (main.js + hash-worker.js)  
Hash a large file in a utility process instead of blocking main.  
মেইন আটকে না রেখে utility process-এ বড় ফাইলের hash বের করুন।

```js
// main.js
const { utilityProcess } = require('electron');

ipcMain.handle('hash-file', (_event, file) => new Promise((resolve, reject) => {
  const child = utilityProcess.fork(path.join(__dirname, 'hash-worker.js'));
  child.once('message', (hash) => { resolve(hash); child.kill(); });
  child.once('exit', (code) => reject(new Error('worker exited ' + code)));
  child.postMessage(file);   // validate file first, as on day 13
}));

// hash-worker.js — runs in its own process
const crypto = require('node:crypto');
const fs = require('node:fs');
process.parentPort.once('message', (e) => {
  const hash = crypto.createHash('sha256');
  fs.createReadStream(e.data)
    .on('data', (chunk) => hash.update(chunk))
    .on('end', () => process.parentPort.postMessage(hash.digest('hex')));
});
```

**Flow · ফ্লো:** Heavy work goes to its own process, so the UI never freezes. · ভারী কাজ নিজস্ব প্রসেসে যায়, তাই UI কখনো জমে না।

```text
[renderer] hash big file (অনুরোধ)
   ↓
[main] utilityProcess.fork (চাইল্ড)
   ↓
[OS / disk] worker computes (হিসাব)
   ↓
[main] message back (ফল আসে)
   ↓
[renderer] UI stays smooth (মসৃণ UI)
```

**Under the hood · ভেতরের কথা**

Startup time is mostly spent loading JavaScript. Hundreds of small require() calls from inside app.asar are slow; a bundler (Vite, esbuild) turns them into one file. Hidden windows are throttled by default; set backgroundThrottling:false only for windows that must keep timers exact.

চালু হওয়ার সময়ের বেশিরভাগ যায় JavaScript লোডে। app.asar-এর ভেতর থেকে শত শত ছোট require() ধীর; একটি bundler (Vite, esbuild) এগুলোকে এক ফাইলে পরিণত করে। লুকানো উইন্ডো স্বাভাবিকভাবে ধীর (throttled) করা হয়; শুধু যেসব উইন্ডোর টাইমার একদম ঠিক রাখতে হবে সেখানে backgroundThrottling:false দিন।

**Try it · অনুশীলন:** Log the metrics while you open three windows. Which process type uses the most memory?  
তিনটি উইন্ডো খোলার সময় মেট্রিক লগ করুন। কোন প্রসেস টাইপ সবচেয়ে বেশি মেমরি নেয়?

---

### Day 28: Packaging with Electron Forge · দিন ২৮: Electron Forge দিয়ে প্যাকেজিং

**Goal · লক্ষ্য:** Turn the project into an installer people can run.  
প্রজেক্টকে এমন ইনস্টলারে রূপান্তর করুন যা মানুষ চালাতে পারে।

**Key points · মূল বিষয়**

- electron-forge import adds scripts and makers to your package.json.  
  electron-forge import আপনার package.json-এ স্ক্রিপ্ট ও মেকার যোগ করে।
- npm run make builds for the OS you are on; results go to out/make.  
  npm run make আপনার বর্তমান OS-এর জন্য build করে; ফল যায় out/make-এ।
- Your code is packed into app.asar; native modules like SQLite need the auto-unpack-natives plugin.  
  আপনার কোড app.asar-এ প্যাক হয়; SQLite-এর মতো নেটিভ মডিউলের জন্য auto-unpack-natives প্লাগইন লাগে।

**Step by step · ধাপে ধাপে**

1. Commit your work to git first (import edits package.json).  
   আগে git-এ কমিট করুন (import package.json বদলায়)।
2. Run electron-forge import and read the changes it made.  
   electron-forge import চালিয়ে এর বদলগুলো পড়ুন।
3. Run npm run package and open the app folder in out/.  
   npm run package চালিয়ে out/-এ অ্যাপ ফোল্ডার খুলুন।
4. Run npm run make, install the result and launch it from the Start menu.  
   npm run make চালিয়ে ফলটি ইনস্টল করুন এবং Start মেনু থেকে চালান।

**Example 1 · উদাহরণ ১** (terminal)

```bash
npm install --save-dev @electron-forge/cli
npx electron-forge import

# try the packaged app without installing
npm run package

# build the installer for this OS
npm run make
# → out/make/squirrel.windows/x64/my-electron-app-1.0.0 Setup.exe
```

**Example 2 · উদাহরণ ২** (forge.config.js)  
A complete Forge config with installers for three OSes and native-module support.  
তিন OS-এর ইনস্টলার ও নেটিভ মডিউল সাপোর্টসহ পূর্ণ Forge কনফিগ।

```js
module.exports = {
  packagerConfig: {
    asar: true,
    name: 'Daily Notes',
    executableName: 'daily-notes',
    icon: 'assets/icon'
  },
  makers: [
    { name: '@electron-forge/maker-squirrel', config: { setupIcon: 'assets/icon.ico' } },
    { name: '@electron-forge/maker-zip', platforms: ['darwin'] },
    { name: '@electron-forge/maker-deb', config: {} }
  ],
  plugins: [
    { name: '@electron-forge/plugin-auto-unpack-natives', config: {} }
  ]
};
```

**Flow · ফ্লো:** What npm run make does on Windows. · Windows-এ npm run make যা করে।

```text
[tool] npm run make (শুরু)
   ↓
[tool] package + asar (প্যাকেজ)
   ↓
[tool] maker-squirrel (ইনস্টলার)
   ↓
[OS / disk] out/make/…exe (ফাইল তৈরি)
   ↓
[user] installs app (ইনস্টল করে)
```

> **Diagram:** `npm run make` does the first three steps; signing and publishing are configured once and then automatic.  
> `npm run make` প্রথম তিনটি ধাপ করে; সাইন ও প্রকাশ একবার কনফিগার করলে পরে স্বয়ংক্রিয়।

| OS | Forge maker · Forge মেকার | Output · ফলাফল | Build on · কোথায় বানাবেন |
| --- | --- | --- | --- |
| Windows | `maker-squirrel`, `maker-wix` | `Setup.exe`, `.msi` | Windows (or CI) · Windows (বা CI) |
| macOS | `maker-dmg`, `maker-zip` | `.dmg`, `.zip` | A Mac (needed for signing) · Mac (সাইনের জন্য দরকার) |
| Linux | `maker-deb`, `maker-rpm` | `.deb`, `.rpm` | Linux (or CI) · Linux (বা CI) |

electron-builder is the popular alternative: one config in package.json, many targets (NSIS, AppImage, portable). Pick one tool, not both.  
electron-builder জনপ্রিয় বিকল্প: package.json-এ এক কনফিগ, অনেক টার্গেট (NSIS, AppImage, portable)। একটিই বেছে নিন, দুটো নয়।

**Under the hood · ভেতরের কথা**

asar is a simple archive format, and Electron patches fs so require and readFile work inside it as if it were a folder. Executables and native .node files cannot run from inside an archive, so they are left in app.asar.unpacked. Find bundled resources with process.resourcesPath.

asar একটি সাধারণ আর্কাইভ ফরম্যাট, এবং Electron fs-কে এমনভাবে বদলে দেয় যাতে require ও readFile এর ভেতরে ফোল্ডারের মতো কাজ করে। এক্সিকিউটেবল ও নেটিভ .node ফাইল আর্কাইভের ভেতর থেকে চলতে পারে না, তাই সেগুলো app.asar.unpacked-এ রাখা হয়। বান্ডেল করা রিসোর্স process.resourcesPath দিয়ে খুঁজুন।

**Try it · অনুশীলন:** Make the Windows installer, install it, find your app in the Start menu and confirm notes are still saved after reinstalling.  
Windows ইনস্টলার বানিয়ে ইনস্টল করুন, Start মেনুতে অ্যাপ খুঁজুন এবং আবার ইনস্টলের পরও নোট আছে কিনা দেখুন।

---

### Week 4 quiz · সপ্তাহ ৪ কুইজ

1. "Compiled against a different Node.js version" — what fixes it? · "Compiled against a different Node.js version" — সমাধান কী?
   - a) Reinstall Node.js · Node.js আবার ইনস্টল
   - b) Run electron-rebuild · electron-rebuild চালানো
   - c) Delete package.json · package.json মুছে ফেলা

   **Answer · উত্তর:** b) The native module must be compiled for Electron's own Node ABI. · নেটিভ মডিউলকে Electron-এর নিজস্ব Node ABI-র জন্য কম্পাইল করতে হবে।

2. Where do user settings belong? · ব্যবহারকারীর সেটিংস কোথায় রাখবেন?
   - a) __dirname
   - b) app.getPath("userData")
   - c) The desktop · ডেস্কটপে

   **Answer · উত্তর:** b) The app folder is read-only once packaged; userData is per user and survives updates. · প্যাকেজের পর অ্যাপ ফোল্ডার শুধু পড়া যায়; userData প্রতি ব্যবহারকারীর এবং আপডেটের পরও থাকে।

3. setWindowOpenHandler returning deny plus shell.openExternal means… · setWindowOpenHandler deny দিলে এবং shell.openExternal ডাকলে…
   - a) Links open in the user's browser · লিংক ব্যবহারকারীর ব্রাউজারে খোলে
   - b) Links never open · লিংক কখনো খোলে না
   - c) Links open in a new app window · লিংক নতুন অ্যাপ উইন্ডোতে খোলে

   **Answer · উত্তর:** a) Untrusted sites stay out of your privileged app windows. · অবিশ্বস্ত সাইট আপনার ক্ষমতাসম্পন্ন অ্যাপ উইন্ডোর বাইরে থাকে।

---

## Week 5: Release and capstone · সপ্তাহ ৫: রিলিজ ও চূড়ান্ত প্রজেক্ট

Icons, signing and auto-update, then one complete app that uses everything.  
আইকন, সাইনিং ও অটো-আপডেট, তারপর সবকিছু মিলিয়ে একটি পূর্ণ অ্যাপ।

*Days 29–30 · about 5 hours · দিন ২৯–৩০ · প্রায় ৫ ঘণ্টা*

### Day 29: Icons, signing and auto-update · দিন ২৯: আইকন, সাইনিং ও অটো-আপডেট

**Goal · লক্ষ্য:** Make the app look finished and update itself.  
অ্যাপকে সম্পূর্ণ দেখান এবং নিজে নিজে আপডেট হতে দিন।

**Key points · মূল বিষয়**

- Icons: .ico for Windows, .icns for macOS, .png for Linux; give Forge the path without the extension.  
  আইকন: Windows-এ .ico, macOS-এ .icns, Linux-এ .png; Forge-কে extension ছাড়া পাথ দিন।
- Unsigned apps trigger SmartScreen on Windows and are blocked on macOS; signing needs a paid certificate.  
  সাইন ছাড়া অ্যাপে Windows-এ SmartScreen সতর্কতা আসে, macOS-এ আটকে যায়; সাইনের জন্য পেইড সার্টিফিকেট লাগে।
- Open-source apps on public GitHub can auto-update for free with update-electron-app.  
  পাবলিক GitHub-এর ওপেন-সোর্স অ্যাপ update-electron-app দিয়ে বিনামূল্যে অটো-আপডেট পায়।

**Step by step · ধাপে ধাপে**

1. Make a 512×512 PNG icon and convert it to .ico and .icns.  
   ৫১২×৫১২ PNG আইকন বানিয়ে .ico ও .icns-এ রূপান্তর করুন।
2. Set packagerConfig.icon and rebuild.  
   packagerConfig.icon সেট করে আবার build করুন।
3. Push the project to a public GitHub repo and add the publisher.  
   প্রজেক্ট পাবলিক GitHub রিপোতে পুশ করে publisher যোগ করুন।
4. Add update-electron-app, bump the version, tag it and let the workflow publish.  
   update-electron-app যোগ করে ভার্সন বাড়ান, ট্যাগ দিন এবং workflow-কে প্রকাশ করতে দিন।

**Example 1 · উদাহরণ ১** (forge.config.js + main.js)

```js
// forge.config.js
module.exports = {
  packagerConfig: { icon: 'assets/icon', asar: true },
  publishers: [{
    name: '@electron-forge/publisher-github',
    config: { repository: { owner: 'your-name', name: 'my-electron-app' } }
  }]
};

// main.js  (npm install update-electron-app)
const { updateElectronApp } = require('update-electron-app');
updateElectronApp(); // checks GitHub Releases in the background
```

**Example 2 · উদাহরণ ২** (.github/workflows/release.yml)  
Build and publish for Windows, macOS and Linux automatically on every version tag.  
প্রতিটি ভার্সন ট্যাগে Windows, macOS ও Linux-এর জন্য স্বয়ংক্রিয় build ও প্রকাশ।

```yaml
name: release
on:
  push:
    tags: ['v*']
permissions:
  contents: write
jobs:
  build:
    strategy:
      matrix:
        os: [windows-latest, macos-latest, ubuntu-latest]
    runs-on: ${{ matrix.os }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npm ci
      - run: npm run publish
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

**Flow · ফ্লো:** A release goes from a git tag to every installed copy. · একটি রিলিজ git ট্যাগ থেকে প্রতিটি ইনস্টল করা কপিতে যায়।

```text
[tool] git tag v1.0.1 (ট্যাগ)
   ↓
[tool] npm run publish (প্রকাশ)
   ↓
[OS / disk] GitHub Release (রিলিজ)
   ↓
[main] updateElectronApp() (খোঁজে)
   ↓
[user] restart → v1.0.1 (নতুন ভার্সন)
```

> **Diagram:** Users never download your app twice: each release flows to installed copies on its own.  
> ব্যবহারকারীকে আর দ্বিতীয়বার ডাউনলোড করতে হয় না: প্রতিটি রিলিজ নিজে থেকেই পৌঁছে যায়।

**Under the hood · ভেতরের কথা**

Windows signing uses an Authenticode certificate, and SmartScreen warnings fade as your signed app builds a download reputation. macOS also requires notarization: Apple scans the signed app before Gatekeeper lets it open. The free update.electronjs.org service needs a public GitHub repo and, on macOS, a signed app.

Windows সাইনিং Authenticode সার্টিফিকেট ব্যবহার করে, এবং সাইন করা অ্যাপ ডাউনলোডের সুনাম তৈরি করলে SmartScreen সতর্কতা কমে যায়। macOS-এ notarization-ও লাগে: Gatekeeper খুলতে দেওয়ার আগে Apple সাইন করা অ্যাপটি স্ক্যান করে। বিনামূল্যের update.electronjs.org সেবার জন্য পাবলিক GitHub রিপো এবং macOS-এ সাইন করা অ্যাপ লাগে।

**Try it · অনুশীলন:** Design a 512×512 icon, convert it to .ico and rebuild. If your repo is public, publish a v1.0.1 and watch v1.0.0 update.  
512×512 আইকন বানিয়ে .ico-তে রূপান্তর করে আবার build করুন। রিপো পাবলিক হলে v1.0.1 প্রকাশ করে দেখুন v1.0.0 আপডেট হয় কিনা।

---

### Day 30: Capstone: Daily Notes app · দিন ৩০: চূড়ান্ত প্রজেক্ট: Daily Notes অ্যাপ

**Goal · লক্ষ্য:** Ship one complete app that uses what you learned in all 29 days.  
২৯ দিনের সব শিখন দিয়ে একটি পূর্ণ অ্যাপ প্রকাশ করুন।

**Key points · মূল বিষয়**

- Work through the feature table below; each row points to the day that taught it.  
  নিচের ফিচার টেবিল ধরে কাজ করুন; প্রতিটি সারি বলে দেয় কোন দিনে শিখেছেন।
- Keep main.js small: split into windows.js, menu.js, ipc.js, db.js.  
  main.js ছোট রাখুন: windows.js, menu.js, ipc.js, db.js-এ ভাগ করুন।
- Write a README with a screenshot and share the installer with a friend.  
  স্ক্রিনশটসহ README লিখুন এবং বন্ধুকে ইনস্টলার দিন।

**Step by step · ধাপে ধাপে**

1. Plan: sketch the screens on paper and list the IPC channels you need.  
   পরিকল্পনা: কাগজে স্ক্রিন আঁকুন এবং দরকারি IPC চ্যানেলের তালিকা করুন।
2. Scaffold the folder structure and move code into modules.  
   ফোল্ডার কাঠামো বানিয়ে কোড মডিউলে সরান।
3. Build features row by row from the table, testing each one.  
   টেবিল ধরে সারি অনুযায়ী ফিচার বানান, প্রতিটি পরীক্ষা করে।
4. Run the security checklist again, then write two Playwright tests.  
   আবার নিরাপত্তা চেকলিস্ট মিলান, তারপর দুটি Playwright টেস্ট লিখুন।
5. Make the installer, publish a release and share it.  
   ইনস্টলার বানিয়ে রিলিজ প্রকাশ করুন এবং শেয়ার করুন।

**Example 1 · উদাহরণ ১** (project structure)

```text
daily-notes/
├─ package.json
├─ forge.config.js
├─ src/
│  ├─ main.js        // app lifecycle only
│  ├─ windows.js     // createMainWindow, openSettings
│  ├─ menu.js        // application + context menus
│  ├─ ipc.js         // every ipcMain.handle in one place
│  ├─ db.js          // SQLite
│  ├─ preload.js     // window.api
│  └─ renderer/
│     ├─ index.html
│     ├─ styles.css
│     └─ renderer.js
├─ assets/icon.ico
└─ tests/app.spec.js
```

**Example 2 · উদাহরণ ২** (src/ipc.js + src/main.js)  
How the modules connect: main.js only wires them together.  
মডিউলগুলো কীভাবে যুক্ত: main.js শুধু জোড়া লাগায়।

```js
// src/ipc.js
const { ipcMain } = require('electron');
const notes = require('./db');

module.exports = function registerIpc() {
  ipcMain.handle('notes:list', () => notes.list());
  ipcMain.handle('notes:add', (_e, title, body) => notes.add(String(title), String(body)));
  ipcMain.handle('notes:delete', (_e, id) => notes.remove(Number(id)));
};

// src/main.js
const { app } = require('electron');
const registerIpc = require('./ipc');
const { createMainWindow } = require('./windows');
const { buildMenu } = require('./menu');

app.whenReady().then(() => {
  registerIpc();
  buildMenu();
  createMainWindow();
});
```

**Flow · ফ্লো:** The capstone's layers: each file has one job. · চূড়ান্ত প্রজেক্টের স্তর: প্রতিটি ফাইলের একটিই কাজ।

```text
[renderer] renderer/ (UI)
   ↓
[preload] preload.js (window.api)
   ↓
[main] ipc.js (সব হ্যান্ডলার)
   ↓
[main] db.js (ডেটা লজিক)
   ↓
[OS / disk] notes.db (ডিস্ক)
```

| Feature · ফিচার | Learned on · যে দিনে শিখেছেন | Done when · সম্পন্ন যখন |
| --- | --- | --- |
| Safe window + preload · নিরাপদ উইন্ডো + প্রিলোড | 4, 9, 24 | No Node in renderer, CSP set · রেন্ডারারে Node নেই, CSP আছে |
| Note list + editor · নোট তালিকা + এডিটর | 5, 6, 21 | Create, edit, delete notes · নোট তৈরি, সম্পাদনা, মুছা |
| Storage · সংরক্ষণ | 22, 23 | Notes survive a restart · রিস্টার্টের পরও নোট থাকে |
| Menu + shortcuts · মেনু + শর্টকাট | 12, 15, 19 | Ctrl+N new, Ctrl+S save · Ctrl+N নতুন, Ctrl+S সেভ |
| Export to file · ফাইলে এক্সপোর্ট | 16, 17 | Save dialog writes .md · সেভ ডায়ালগে .md লেখে |
| Reminder · রিমাইন্ডার | 18, 19 | Notification + tray icon · নোটিফিকেশন + ট্রে আইকন |
| Test + ship · টেস্ট + প্রকাশ | 26, 28, 29 | One passing test, installer built · একটি টেস্ট পাস, ইনস্টলার তৈরি |

**Under the hood · ভেতরের কথা**

Think of main.js as a router: it wires modules together and holds no logic of its own. Logic in plain modules can be unit-tested without starting Electron, ipc.js becomes the one place to audit security, and a later move to TypeScript or a framework touches only the renderer folder.

main.js-কে একটি রাউটার ভাবুন: এটি মডিউলগুলো জুড়ে দেয়, নিজে কোনো লজিক রাখে না। সাধারণ মডিউলের লজিক Electron চালু না করেই unit-test করা যায়, নিরাপত্তা যাচাইয়ের একমাত্র জায়গা হয় ipc.js, আর পরে TypeScript বা ফ্রেমওয়ার্কে গেলে শুধু renderer ফোল্ডার বদলাতে হয়।

**Try it · অনুশীলন:** Tick every row of the feature table, build the installer and celebrate: you made a desktop app.  
ফিচার টেবিলের প্রতিটি সারি টিক দিন, ইনস্টলার বানান এবং উদযাপন করুন: আপনি একটি ডেস্কটপ অ্যাপ বানিয়েছেন।

#### Complete source code: daily-notes · সম্পূর্ণ সোর্স কোড

Keep the folder structure exactly as the tab names show. npm install, npm start. Notes, search, autosave, export, reminders, menu, tray (with assets/icon.png) and tests all work.  
ট্যাবের নাম অনুযায়ী ফোল্ডার কাঠামো হুবহু রাখুন। npm install, npm start। নোট, সার্চ, অটোসেভ, এক্সপোর্ট, রিমাইন্ডার, মেনু, ট্রে (assets/icon.png সহ) ও টেস্ট সব কাজ করে।

`daily-notes/package.json`

```json
{
  "name": "daily-notes",
  "productName": "Daily Notes",
  "version": "1.0.0",
  "description": "Capstone of Electron in 30 days: a notes app with search, export, reminders and a tray icon",
  "main": "src/main.js",
  "scripts": {
    "start": "electron .",
    "test": "playwright test",
    "package": "electron-forge package",
    "make": "electron-forge make"
  },
  "devDependencies": {
    "electron": "^45.7.0"
  }
}
```

`daily-notes/README.md`

```markdown
# Daily Notes

The capstone app from "Electron in 30 days".

## Run it

    npm install
    npm start

## Optional extras

    # tray icon: put a 32×32 PNG at assets/icon.png

    # tests (day 26)
    npm install --save-dev @playwright/test
    npm test

    # installers (day 28)
    npm install --save-dev @electron-forge/cli
    npx electron-forge import
    npm run make

## Where things live

| File | Job |
| --- | --- |
| src/main.js | App lifecycle only |
| src/windows.js | Creates and shows the main window |
| src/menu.js | Application menu and tray |
| src/ipc.js | Every IPC handler, with validation |
| src/db.js | Notes stored in userData/notes.json |
| src/preload.js | The `window.api` bridge |
| src/renderer/ | The user interface |

To move to SQLite (day 23), rewrite only `src/db.js`, keeping the same functions.
```

`daily-notes/forge.config.js`

```js
module.exports = {
  packagerConfig: {
    asar: true,
    name: 'Daily Notes',
    executableName: 'daily-notes'
    // icon: 'assets/icon'   // add icon.ico / icon.icns / icon.png first (day 29)
  },
  makers: [
    { name: '@electron-forge/maker-squirrel', config: {} },
    { name: '@electron-forge/maker-zip', platforms: ['darwin'] },
    { name: '@electron-forge/maker-deb', config: {} }
  ]
};
```

`daily-notes/src/main.js`

```js
const { app, BrowserWindow, session } = require('electron');
const db = require('./db');
const registerIpc = require('./ipc');
const { createMainWindow, showMainWindow } = require('./windows');
const { buildMenu, createTray } = require('./menu');

// tests can point the app at a temporary data folder (day 26)
if (process.env.APP_USER_DATA) app.setPath('userData', process.env.APP_USER_DATA);

if (!app.requestSingleInstanceLock()) {
  app.quit();                                    // already running
} else {
  app.on('second-instance', showMainWindow);
  if (process.platform === 'win32') app.setAppUserModelId('com.example.dailynotes');

  app.whenReady().then(() => {
    // refuse camera, microphone, location... we never need them (day 24)
    session.defaultSession.setPermissionRequestHandler((_wc, _perm, callback) => callback(false));

    db.load();
    registerIpc();
    buildMenu();
    createTray();
    createMainWindow();

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createMainWindow();
    });
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
  });
}
```

`daily-notes/src/windows.js`

```js
const { BrowserWindow, shell } = require('electron');
const path = require('node:path');

let mainWindow = null;

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1000,
    height: 680,
    minWidth: 640,
    minHeight: 420,
    show: false,
    backgroundColor: '#ffffff',
    title: 'Daily Notes',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  mainWindow.once('ready-to-show', () => mainWindow.show());

  // links open in the real browser; the app window never leaves our files
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://')) shell.openExternal(url);
    return { action: 'deny' };
  });
  mainWindow.webContents.on('will-navigate', (e) => e.preventDefault());

  mainWindow.on('closed', () => { mainWindow = null; });
  mainWindow.loadFile(path.join(__dirname, 'renderer', 'index.html'));
  return mainWindow;
}

function getMainWindow() {
  return mainWindow;
}

function showMainWindow() {
  if (!mainWindow) return createMainWindow();
  if (mainWindow.isMinimized()) mainWindow.restore();
  mainWindow.show();
  mainWindow.focus();
  return mainWindow;
}

module.exports = { createMainWindow, getMainWindow, showMainWindow };
```

`daily-notes/src/menu.js`

```js
const { app, dialog, Menu, Tray, nativeImage } = require('electron');
const path = require('node:path');
const { getMainWindow, showMainWindow } = require('./windows');

let tray = null;   // keep a reference or it is garbage-collected

// menu items and the tray send the same actions the buttons use
function send(action) {
  return () => {
    const win = getMainWindow();
    showMainWindow();
    if (win) win.webContents.send('menu', action);
  };
}

function buildMenu() {
  const isMac = process.platform === 'darwin';
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    ...(isMac ? [{ role: 'appMenu' }] : []),
    { label: 'File', submenu: [
      { label: 'New Note', accelerator: 'CmdOrCtrl+N', click: send('new') },
      { label: 'Save', accelerator: 'CmdOrCtrl+S', click: send('save') },
      { label: 'Export as Markdown…', accelerator: 'CmdOrCtrl+E', click: send('export') },
      { type: 'separator' },
      isMac ? { role: 'close' } : { role: 'quit' }
    ] },
    { role: 'editMenu' },
    { role: 'viewMenu' },
    { label: 'Help', submenu: [
      { label: 'About Daily Notes',
        click: () => dialog.showMessageBox({
          message: 'Daily Notes ' + app.getVersion(),
          detail: 'Built during the 30-day Electron course.'
        }) }
    ] }
  ]));
}

function createTray() {
  const icon = nativeImage.createFromPath(path.join(__dirname, '..', 'assets', 'icon.png'));
  if (icon.isEmpty()) return null;               // add assets/icon.png to enable it
  tray = new Tray(icon.resize({ width: 16, height: 16 }));
  tray.setToolTip('Daily Notes');
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: 'Show Daily Notes', click: () => showMainWindow() },
    { label: 'New Note', click: send('new') },
    { type: 'separator' },
    { role: 'quit' }
  ]));
  tray.on('click', () => showMainWindow());
  return tray;
}

module.exports = { buildMenu, createTray };
```

`daily-notes/src/ipc.js`

```js
const { app, ipcMain, dialog, BrowserWindow, Notification, Menu } = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');
const db = require('./db');
const { showMainWindow } = require('./windows');

const shown = new Set();   // keep notifications alive until closed

// only our own file:// pages may call us (day 24)
function isTrusted(event) {
  try {
    return new URL(event.senderFrame.url).protocol === 'file:';
  } catch {
    return false;
  }
}

function handle(channel, fn) {
  ipcMain.handle(channel, (event, ...args) => {
    if (!isTrusted(event)) throw new Error('Untrusted sender');
    return fn(event, ...args);
  });
}

function toId(value) {
  const id = Number(value);
  if (!Number.isInteger(id)) throw new Error('Bad id');
  return id;
}

module.exports = function registerIpc() {
  handle('notes:list', (_e, query) => db.list(query));
  handle('notes:get', (_e, id) => db.get(toId(id)));
  handle('notes:add', () => db.add());
  handle('notes:update', (_e, id, title, body) => db.update(toId(id), title, body));

  handle('notes:delete', async (event, id) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    const { response } = await dialog.showMessageBox(win, {
      type: 'warning',
      buttons: ['Delete', 'Cancel'],
      defaultId: 1,
      cancelId: 1,
      message: 'Delete this note?',
      detail: 'This cannot be undone.'
    });
    if (response !== 0) return false;
    await db.remove(toId(id));
    return true;
  });

  handle('notes:export', async (event, id) => {
    const note = db.get(toId(id));
    if (!note) return false;
    const win = BrowserWindow.fromWebContents(event.sender);
    const safeName = (note.title || 'note').replace(/[^\w\- ]+/g, '').trim() || 'note';
    const { canceled, filePath } = await dialog.showSaveDialog(win, {
      defaultPath: path.join(app.getPath('documents'), safeName + '.md'),
      filters: [{ name: 'Markdown', extensions: ['md'] }]
    });
    if (canceled) return false;
    await fs.writeFile(filePath, '# ' + (note.title || 'Untitled') + '\n\n' + note.body, 'utf8');
    return true;
  });

  handle('remind', (_e, text, minutes) => {
    const mins = Math.min(Math.max(Math.round(Number(minutes)) || 1, 1), 24 * 60);
    setTimeout(() => {
      if (!Notification.isSupported()) return;
      const n = new Notification({
        title: 'Daily Notes reminder',
        body: String(text).slice(0, 200) || 'Time to look at your note'
      });
      shown.add(n);
      n.on('click', () => showMainWindow());
      n.on('close', () => shown.delete(n));
      n.show();
    }, mins * 60 * 1000);
    return mins;
  });

  ipcMain.on('context-menu', (event) => {
    Menu.buildFromTemplate([
      { role: 'cut' }, { role: 'copy' }, { role: 'paste' },
      { type: 'separator' },
      { role: 'selectAll' }
    ]).popup({ window: BrowserWindow.fromWebContents(event.sender) });
  });
};
```

`daily-notes/src/db.js`

```js
const { app } = require('electron');
const fs = require('node:fs');
const path = require('node:path');

let file = null;
let notes = [];
let queue = Promise.resolve();

function load() {
  file = path.join(app.getPath('userData'), 'notes.json');
  try {
    notes = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    notes = [];                       // first run, or a broken file
  }
}

// one write at a time, each one atomic (days 17 and 22)
function persist() {
  const data = JSON.stringify(notes, null, 2);
  queue = queue.catch(() => {}).then(async () => {
    await fs.promises.writeFile(file + '.tmp', data, 'utf8');
    await fs.promises.rename(file + '.tmp', file);
  });
  return queue;
}

const summary = (n) => ({ id: n.id, title: n.title || 'Untitled', updated: n.updated });

module.exports = {
  load,

  list(query = '') {
    const q = String(query).toLowerCase().slice(0, 100);
    return notes
      .filter((n) => !q || n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q))
      .sort((a, b) => b.updated.localeCompare(a.updated))
      .map(summary);
  },

  get(id) {
    return notes.find((n) => n.id === id) || null;
  },

  async add() {
    const now = new Date().toISOString();
    const id = notes.reduce((max, n) => Math.max(max, n.id), 0) + 1;
    const note = { id, title: '', body: '', created: now, updated: now };
    notes.push(note);
    await persist();
    return note;
  },

  async update(id, title, body) {
    const note = notes.find((n) => n.id === id);
    if (!note) throw new Error('Note not found');
    note.title = String(title).slice(0, 200);
    note.body = String(body);
    note.updated = new Date().toISOString();
    await persist();
    return summary(note);
  },

  async remove(id) {
    notes = notes.filter((n) => n.id !== id);
    await persist();
  }
};
```

`daily-notes/src/preload.js`

```js
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  list: (query) => ipcRenderer.invoke('notes:list', query),
  get: (id) => ipcRenderer.invoke('notes:get', id),
  add: () => ipcRenderer.invoke('notes:add'),
  update: (id, title, body) => ipcRenderer.invoke('notes:update', id, title, body),
  remove: (id) => ipcRenderer.invoke('notes:delete', id),
  exportNote: (id) => ipcRenderer.invoke('notes:export', id),
  remind: (text, minutes) => ipcRenderer.invoke('remind', text, minutes),
  onMenu: (callback) => {
    const listener = (_event, action) => callback(action);
    ipcRenderer.on('menu', listener);
    return () => ipcRenderer.removeListener('menu', listener);
  }
});

window.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  ipcRenderer.send('context-menu');
});
```

`daily-notes/src/renderer/index.html`

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta http-equiv="Content-Security-Policy"
        content="default-src 'self'; script-src 'self'; style-src 'self'">
  <link rel="stylesheet" href="styles.css">
  <title>Daily Notes</title>
</head>
<body>
  <aside>
    <div class="top">
      <input id="search" type="search" placeholder="Search · খুঁজুন">
      <button id="new" title="New note (Ctrl+N)">+ New</button>
    </div>
    <ul id="list"></ul>
  </aside>

  <main>
    <div id="empty" class="empty">
      <h2>No note selected</h2>
      <p>Press Ctrl+N or click “+ New” to write your first note.</p>
      <p>নতুন নোট লিখতে Ctrl+N চাপুন।</p>
    </div>

    <div id="editor" hidden>
      <input id="title" placeholder="Title · শিরোনাম">
      <textarea id="body" placeholder="Write here… এখানে লিখুন…"></textarea>
      <footer>
        <span id="status">Saved</span>
        <span class="spacer"></span>
        <label>Remind in <input id="mins" type="number" min="1" value="10"> min</label>
        <button id="remind">Remind</button>
        <button id="export">Export .md</button>
        <button id="delete" class="danger">Delete</button>
        <button id="save" class="primary">Save</button>
      </footer>
    </div>
  </main>

  <script src="renderer.js"></script>
</body>
</html>
```

`daily-notes/src/renderer/styles.css`

```css
* { box-sizing: border-box; }

:root {
  color-scheme: light dark;
  --green: #00463c;
  --line: #8884;
  --soft: #8881;
}

body {
  margin: 0;
  height: 100vh;
  display: grid;
  grid-template-columns: 280px 1fr;
  font-family: system-ui, 'Hind Siliguri', sans-serif;
  background: Canvas;
  color: CanvasText;
}

aside { border-right: 1px solid var(--line); display: flex; flex-direction: column; min-height: 0; }
.top { display: flex; gap: 8px; padding: 12px; border-bottom: 1px solid var(--line); }

input, button, textarea { font: inherit; color: inherit; }

#search {
  flex: 1;
  min-width: 0;
  height: 36px;
  padding: 0 10px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: transparent;
}

button {
  height: 36px;
  padding: 0 14px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: transparent;
  cursor: pointer;
}
button:hover { background: var(--soft); }
button.primary, #new { background: var(--green); border-color: var(--green); color: #fff; }
button.danger { color: #ff6f59; }

#list { list-style: none; margin: 0; padding: 6px; overflow-y: auto; flex: 1; }
#list li { padding: 10px 12px; border-radius: 8px; cursor: pointer; display: grid; gap: 2px; }
#list li:hover { background: var(--soft); }
#list li.active { background: var(--green); color: #fff; }
#list small { opacity: .7; }

main { display: flex; min-width: 0; }

.empty { margin: auto; text-align: center; opacity: .7; padding: 24px; }

#editor { flex: 1; display: flex; flex-direction: column; min-width: 0; }
#editor[hidden] { display: none; }

#title {
  border: 0;
  outline: 0;
  padding: 20px 24px 8px;
  font-size: 26px;
  font-weight: 700;
  background: transparent;
}

#body {
  flex: 1;
  border: 0;
  outline: 0;
  resize: none;
  padding: 8px 24px 20px;
  font-size: 16px;
  line-height: 1.6;
  background: transparent;
}

footer {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 10px 14px;
  border-top: 1px solid var(--line);
  font-size: 14px;
}
.spacer { flex: 1; }
#mins { width: 60px; height: 32px; padding: 0 6px; border: 1px solid var(--line); border-radius: 6px; background: transparent; }
body.dirty #status { color: #ff6f59; }
```

`daily-notes/src/renderer/renderer.js`

```js
const $ = (id) => document.getElementById(id);
let current = null;   // id of the open note
let dirty = false;
let timer = null;

function setDirty(value) {
  dirty = value;
  $('status').textContent = value ? '● Unsaved' : 'Saved';
  document.body.classList.toggle('dirty', value);
}

function formatDate(iso) {
  return new Date(iso).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
}

async function refreshList() {
  const notes = await window.api.list($('search').value);
  $('list').replaceChildren(...notes.map((n) => {
    const li = document.createElement('li');
    if (n.id === current) li.className = 'active';
    const title = document.createElement('strong');
    title.textContent = n.title;                     // text, never HTML
    const date = document.createElement('small');
    date.textContent = formatDate(n.updated);
    li.append(title, date);
    li.addEventListener('click', () => openNote(n.id));
    return li;
  }));
}

async function saveCurrent() {
  clearTimeout(timer);
  if (current === null || !dirty) return true;
  await window.api.update(current, $('title').value, $('body').value);
  setDirty(false);
  await refreshList();
  return true;
}

async function openNote(id) {
  await saveCurrent();                               // never lose the note you leave
  const note = await window.api.get(id);
  if (!note) return;
  current = note.id;
  $('title').value = note.title;
  $('body').value = note.body;
  $('empty').hidden = true;
  $('editor').hidden = false;
  setDirty(false);
  await refreshList();
  $('body').focus();
}

async function newNote() {
  await saveCurrent();
  const note = await window.api.add();
  await openNote(note.id);
  $('title').focus();
}

async function deleteNote() {
  if (current === null) return;
  if (!(await window.api.remove(current))) return;  // user pressed Cancel
  current = null;
  $('editor').hidden = true;
  $('empty').hidden = false;
  setDirty(false);
  await refreshList();
}

async function exportNote() {
  if (current === null) return;
  await saveCurrent();
  if (await window.api.exportNote(current)) $('status').textContent = 'Exported';
}

async function remind() {
  const text = $('title').value || $('body').value.slice(0, 80);
  const mins = await window.api.remind(text, $('mins').value);
  $('status').textContent = 'Reminder in ' + mins + ' min';
}

$('new').addEventListener('click', newNote);
$('save').addEventListener('click', saveCurrent);
$('delete').addEventListener('click', deleteNote);
$('export').addEventListener('click', exportNote);
$('remind').addEventListener('click', remind);
$('search').addEventListener('input', refreshList);

// typing marks the note unsaved and autosaves 2 s after you stop
for (const field of [$('title'), $('body')]) {
  field.addEventListener('input', () => {
    setDirty(true);
    clearTimeout(timer);
    timer = setTimeout(saveCurrent, 2000);
  });
}

// File menu and tray use the same actions as the buttons
const actions = { new: newNote, save: saveCurrent, export: exportNote };
window.api.onMenu((action) => actions[action] && actions[action]());

refreshList();
```

`daily-notes/tests/app.spec.js`

```js
// npm install --save-dev @playwright/test
// run: npm test
const { test, expect, _electron: electron } = require('@playwright/test');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

async function launch(dataDir) {
  const app = await electron.launch({
    args: ['.'],
    env: { ...process.env, APP_USER_DATA: dataDir }
  });
  return { app, win: await app.firstWindow() };
}

test('a new note is saved and survives a restart', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'daily-notes-'));

  let { app, win } = await launch(dir);
  await win.click('#new');
  await win.fill('#title', 'Shopping');
  await win.fill('#body', 'Milk, rice, eggs');
  await win.click('#save');
  await expect(win.locator('#list li')).toHaveCount(1);
  await app.close();

  ({ app, win } = await launch(dir));
  await expect(win.locator('#list li strong')).toHaveText('Shopping');
  await app.close();
});

test('search filters the list', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'daily-notes-'));
  const { app, win } = await launch(dir);

  for (const title of ['Groceries', 'Exam plan']) {
    await win.click('#new');
    await win.fill('#title', title);
    await win.click('#save');
  }
  await win.fill('#search', 'exam');
  await expect(win.locator('#list li')).toHaveCount(1);
  await app.close();
});
```

---

### Week 5 quiz · সপ্তাহ ৫ কুইজ

1. An unsigned Windows installer… · সাইন ছাড়া Windows ইনস্টলার…
   - a) shows a SmartScreen warning · SmartScreen সতর্কতা দেখায়
   - b) cannot be installed at all · একদম ইনস্টল হয় না
   - c) runs slower · ধীরে চলে

   **Answer · উত্তর:** a) Users can still click "Run anyway", but many will not trust it. · ব্যবহারকারী "Run anyway" চাপতে পারেন, তবে অনেকে ভরসা করবেন না।

2. update-electron-app's free service needs… · update-electron-app-এর বিনামূল্যের সেবার জন্য লাগে…
   - a) A public GitHub repo with releases · রিলিজসহ পাবলিক GitHub রিপো
   - b) Your own paid server · নিজের পেইড সার্ভার
   - c) The Microsoft Store · Microsoft Store

   **Answer · উত্তর:** a) It reads releases from update.electronjs.org, which serves public GitHub projects. · এটি update.electronjs.org থেকে রিলিজ পড়ে, যা পাবলিক GitHub প্রজেক্টের জন্য।

3. In the capstone, main.js should… · চূড়ান্ত প্রজেক্টে main.js-এর উচিত…
   - a) hold all the code · সব কোড রাখা
   - b) handle lifecycle and wire modules together · জীবনচক্র সামলানো ও মডিউল জোড়া
   - c) be removed · মুছে ফেলা

   **Answer · উত্তর:** b) Small modules are easier to test, review and secure. · ছোট মডিউল টেস্ট, রিভিউ ও সুরক্ষা করা সহজ।

---

## Glossary · শব্দকোষ

| Term | English | বাংলা |
| --- | --- | --- |
| Main process | The one Node.js process that starts the app and controls windows. | অ্যাপ চালু ও উইন্ডো নিয়ন্ত্রণকারী একমাত্র Node.js প্রসেস। |
| Renderer | A Chromium process that shows one window's web page. | একটি উইন্ডোর ওয়েব পেজ দেখানো Chromium প্রসেস। |
| Preload | Script that runs before the page and exposes a safe API. | পেজের আগে চলা স্ক্রিপ্ট, যা নিরাপদ API দেয়। |
| IPC | Messages between main and renderer on named channels. | নামযুক্ত চ্যানেলে মেইন ও রেন্ডারারের মধ্যে বার্তা। |
| contextBridge | The API for putting functions on window from a preload. | প্রিলোড থেকে window-এ ফাংশন দেওয়ার API। |
| Sandbox | Restriction that stops a renderer from using the OS directly. | যে বিধিনিষেধ রেন্ডারারকে সরাসরি OS ব্যবহার করতে দেয় না। |
| CSP | Content Security Policy: which scripts a page may run. | Content Security Policy: পেজ কোন স্ক্রিপ্ট চালাতে পারবে। |
| userData | Per-user folder for your app's settings and data. | অ্যাপের সেটিংস ও ডেটার জন্য প্রতি-ব্যবহারকারী ফোল্ডার। |
| asar | Archive that packs your source files inside the installed app. | ইনস্টল করা অ্যাপের ভেতরে সোর্স ফাইল প্যাক করার আর্কাইভ। |
| Maker | Forge plugin that builds one installer format. | একটি ইনস্টলার ফরম্যাট তৈরি করা Forge প্লাগইন। |

## After day 30 · ৩০ দিনের পরে

Rebuild the notes app with a framework: `npm init electron-app@latest my-app -- --template=vite` gives you Forge + Vite; add React or Vue and TypeScript on top. Read the official security checklist and Electron Fiddle examples at electronjs.org/docs.  
একটি ফ্রেমওয়ার্ক দিয়ে নোট অ্যাপটি আবার বানান: `npm init electron-app@latest my-app -- --template=vite` দিলে Forge + Vite পাবেন, এর উপর React/Vue ও TypeScript যোগ করুন। electronjs.org/docs-এ অফিসিয়াল নিরাপত্তা চেকলিস্ট ও Electron Fiddle উদাহরণ পড়ুন।
