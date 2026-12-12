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
