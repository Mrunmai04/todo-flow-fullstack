// ==========================================================
// Todo App — frontend logic
// Talks to the Express + MongoDB backend at localhost:5000.
// ==========================================================

// Backend base URL — change this if your backend runs elsewhere.
const API_URL = 'http://localhost:5000';

// ---------- DOM references ----------
const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const emptyState = document.getElementById('empty-state');
const statusEl = document.getElementById('status');
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('.theme-toggle__icon');
const progressLabel = document.getElementById('progress-label');
const progressPercent = document.getElementById('progress-percent');
const progressFill = document.getElementById('progress-fill');

// In-memory cache of todos (mirrors the server)
let todos = [];

// ---------- Status helpers ----------
function showError(message) {
  statusEl.textContent = message;
  statusEl.classList.remove('is-info');
}

function showInfo(message) {
  statusEl.textContent = message;
  statusEl.classList.add('is-info');
}

function clearStatus() {
  statusEl.textContent = '';
  statusEl.classList.remove('is-info');
}

// ---------- Theme (dark mode) ----------
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
  themeToggle.setAttribute(
    'aria-label',
    theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
  );
}

function initTheme() {
  const saved = localStorage.getItem('todo-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (prefersDark ? 'dark' : 'light'));
}

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem('todo-theme', next);
});

// ---------- API helpers ----------
async function apiFetch(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      if (data && data.error) message = data.error;
    } catch {
      /* ignore JSON parse errors */
    }
    throw new Error(message);
  }

  // Some responses may be empty (rare here) — guard the parse.
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

// ---------- Rendering ----------
function updateProgress() {
  const total = todos.length;
  const done = todos.filter((t) => t.completed).length;
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);

  progressLabel.textContent = `${done} of ${total} completed`;
  progressPercent.textContent = `${pct}%`;
  progressFill.style.width = `${pct}%`;
}

function createTodoElement(todo) {
  const li = document.createElement('li');
  li.className = 'todo-item' + (todo.completed ? ' is-completed' : '');
  li.dataset.id = todo._id;

  // Checkbox
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.className = 'todo-item__check';
  checkbox.checked = !!todo.completed;
  checkbox.setAttribute('aria-label', 'Mark complete');
  checkbox.addEventListener('change', () => toggleTodo(todo._id));

  // Text
  const text = document.createElement('span');
  text.className = 'todo-item__text';
  text.textContent = todo.text;

  // Delete button
  const del = document.createElement('button');
  del.type = 'button';
  del.className = 'todo-item__delete';
  del.setAttribute('aria-label', 'Delete todo');
  del.title = 'Delete';
  del.textContent = '✕';
  del.addEventListener('click', () => deleteTodo(todo._id));

  li.append(checkbox, text, del);
  return li;
}

function render() {
  list.innerHTML = '';

  if (todos.length === 0) {
    emptyState.hidden = false;
  } else {
    emptyState.hidden = true;
    const fragment = document.createDocumentFragment();
    todos.forEach((todo) => fragment.appendChild(createTodoElement(todo)));
    list.appendChild(fragment);
  }

  updateProgress();
}

// ---------- Actions ----------
async function loadTodos() {
  try {
    showInfo('Loading todos…');
    todos = await apiFetch('/todos');
    clearStatus();
    render();
  } catch (err) {
    console.error(err);
    showError(
      `Could not load todos. Is the backend running at ${API_URL}? (${err.message})`
    );
  }
}

async function addTodo(text) {
  try {
    const created = await apiFetch('/todos', {
      method: 'POST',
      body: JSON.stringify({ text }),
    });
    todos.unshift(created);
    clearStatus();
    render();
  } catch (err) {
    console.error(err);
    showError(`Could not add todo: ${err.message}`);
  }
}

async function toggleTodo(id) {
  try {
    const updated = await apiFetch(`/todos/${id}`, { method: 'PUT' });
    todos = todos.map((t) => (t._id === id ? updated : t));
    clearStatus();
    render();
  } catch (err) {
    console.error(err);
    showError(`Could not update todo: ${err.message}`);
  }
}

async function deleteTodo(id) {
  // Animate the row out before actually removing it from the DOM.
  const row = list.querySelector(`[data-id="${id}"]`);
  if (row) row.classList.add('is-removing');

  try {
    await apiFetch(`/todos/${id}`, { method: 'DELETE' });
    // Wait for the slide-out animation to finish, then re-render.
    setTimeout(() => {
      todos = todos.filter((t) => t._id !== id);
      clearStatus();
      render();
    }, 220);
  } catch (err) {
    console.error(err);
    if (row) row.classList.remove('is-removing');
    showError(`Could not delete todo: ${err.message}`);
  }
}

// ---------- Form handling ----------
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  addTodo(text);
  input.value = '';
  input.focus();
});

// ---------- Boot ----------
initTheme();
loadTodos();
