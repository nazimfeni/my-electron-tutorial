# Electron in 30 days · ৩০ দিনে Electron

A free, bilingual (English + বাংলা) course for building desktop apps with [Electron](https://www.electronjs.org/). It runs for 30 days at one lesson a day, about an hour each. You start from an empty folder and finish with a packaged notes app that installs on Windows, macOS and Linux.

Electron দিয়ে ডেস্কটপ অ্যাপ তৈরির বিনামূল্যের দ্বিভাষিক (ইংরেজি + বাংলা) কোর্স। ৩০ দিনে প্রতিদিন একটি পাঠ, প্রায় এক ঘণ্টা করে। খালি ফোল্ডার থেকে শুরু করে শেষে একটি প্যাকেজ করা নোট অ্যাপ বানাবেন, যা Windows, macOS ও Linux-এ ইনস্টল হয়।

**▶ Open the course · কোর্সটি খুলুন: https://nazimfeni.github.io/my-electron-tutorial/**

## Start learning · শেখা শুরু করুন

| Format · ধরন | Where · কোথায় |
| --- | --- |
| Interactive page, with diagrams, quizzes, a progress tracker and a dated plan · ইন্টারঅ্যাকটিভ পেজ | **Online:** [nazimfeni.github.io/my-electron-tutorial](https://nazimfeni.github.io/my-electron-tutorial/)<br>Offline: open [`docs/index.html`](docs/index.html) in a browser |
| Full text tutorial, readable on GitHub · পূর্ণ লিখিত টিউটোরিয়াল | [`docs/electron-30-days-tutorial.md`](docs/electron-30-days-tutorial.md) |
| Complete, tested project code · সম্পূর্ণ প্রজেক্ট কোড | [`docs/projects/`](docs/projects/) |

The website is served by GitHub Pages from the `docs/` folder on `main`, and updates automatically after each push.

## What each lesson contains · প্রতিটি পাঠে যা আছে

- A goal, key points and **step-by-step** instructions · লক্ষ্য, মূল বিষয় ও ধাপে ধাপে নির্দেশনা
- **Two code examples** to copy · কপি করার মতো দুটি কোড উদাহরণ
- A **flow diagram** showing which process (main, preload, renderer, OS) does what · কোন প্রসেস কী করে তার ফ্লো ডায়াগ্রাম
- An **"Under the hood"** deep dive and a hands-on **exercise** · গভীর ব্যাখ্যা ও হাতে-কলমে অনুশীলন
- A **quiz** with answers at the end of every week · প্রতি সপ্তাহ শেষে উত্তরসহ কুইজ

The interactive page adds:
- English, Bangla or both languages
- light and dark themes
- a difficulty chart
- a progress tracker
- a **date-wise plan**: choose a start date and a weekly rest day, and every lesson gets a calendar date

## Course outline · কোর্সের রূপরেখা

| Week | Topic · বিষয় | Days |
| --- | --- | --- |
| **1** | Foundations · ভিত্তি | 1. What is Electron?<br>2. Set up and run your first app<br>3. The app lifecycle<br>4. BrowserWindow options<br>5. The page: HTML, CSS and a CSP<br>6. Renderer JavaScript and DevTools<br>7. Project 1: counter app |
| **2** | Processes and IPC · প্রসেস ও IPC | 8. Main, preload and renderer<br>9. Preload and contextBridge<br>10. IPC one-way: renderer to main<br>11. IPC two-way: invoke and handle<br>12. IPC main to renderer<br>13. IPC errors and validation<br>14. Project 2: system monitor |
| **3** | Native desktop features · নেটিভ ডেস্কটপ ফিচার | 15. Application and context menus<br>16. Native dialogs<br>17. Reading and writing files<br>18. Notifications<br>19. Tray icon and global shortcuts<br>20. Multiple windows<br>21. Project 3: notes editor |
| **4** | Data, security and shipping · ডেটা, নিরাপত্তা ও প্রকাশ | 22. Saving settings in userData<br>23. A local database with SQLite<br>24. Security checklist<br>25. Debugging the main process<br>26. Automated tests with Playwright<br>27. Performance and memory<br>28. Packaging with Electron Forge |
| **5** | Release and capstone · রিলিজ ও চূড়ান্ত প্রজেক্ট | 29. Icons, signing and auto-update<br>30. Capstone: Daily Notes app |

## The four projects · চারটি প্রজেক্ট

Each project is complete and runs as it is; all four have been tested in Electron 45.

| Day | Project | What it practises |
| --- | --- | --- |
| 7 | [`day07-counter-app`](docs/projects/day07-counter-app) | Windows, the page, DOM events, `localStorage` |
| 14 | [`day14-system-monitor`](docs/projects/day14-system-monitor) | Preload, `contextBridge`, two-way IPC, a live chart |
| 21 | [`day21-notes-editor`](docs/projects/day21-notes-editor) | Menus, dialogs, safe file saving, an unsaved-changes prompt |
| 30 | [`day30-daily-notes`](docs/projects/day30-daily-notes) | All of the above, plus search, autosave, export, reminders, tray, security checks, tests and packaging |

Run any of them · যেকোনোটি চালাতে:

```bash
cd docs/projects/day30-daily-notes
npm install
npm start
```

## Requirements · যা লাগবে

- [Node.js](https://nodejs.org/) LTS (comes with npm)
- A code editor, such as [VS Code](https://code.visualstudio.com/)
- Basic HTML, CSS and JavaScript

## Repository layout · রিপোজিটরির গঠন

```
my-electron-app/
├─ main.js, index.html, renderer.js   a minimal starter Electron app
├─ package.json
└─ docs/
   ├─ index.html                      interactive tutorial
   ├─ electron-30-days-tutorial.md    full text tutorial
   ├─ projects/                       the four projects
   ├─ embed-projects.js               copies projects/ into index.html
   └─ export-text.js                  rebuilds the .md from index.html
```

To run the starter app in the root folder: `npm install`, then `npm start`.

## Editing the tutorial · টিউটোরিয়াল সম্পাদনা

The lessons live as data inside `docs/index.html`. After you change them:

```bash
node docs/embed-projects.js   # after editing any file in docs/projects/
node docs/export-text.js      # regenerate the Markdown tutorial
```

Run `embed-projects.js` first, then `export-text.js`, so the Markdown picks up the latest project code.
