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
