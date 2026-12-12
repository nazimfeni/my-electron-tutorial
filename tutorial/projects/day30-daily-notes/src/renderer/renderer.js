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
