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
