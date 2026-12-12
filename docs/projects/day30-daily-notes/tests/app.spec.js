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
