"use strict";

const STORAGE_KEY = "tasks";

let tasks = load();
let currentFilter = "all";

const form = document.getElementById("todo-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const countEl = document.getElementById("task-count");
const emptyEl = document.getElementById("empty-state");
const clearBtn = document.getElementById("clear-completed");
const filterButtons = document.querySelectorAll(".filter-btn");

/**
 * Load tasks array safely from localStorage.
 * Returns an empty array if storage is empty or corrupted.
 */
function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item &&
        typeof item.id === "number" &&
        typeof item.text === "string" &&
        typeof item.done === "boolean"
    );
  } catch (err) {
    return [];
  }
}

/**
 * Persist the tasks array to localStorage.
 */
function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

/**
 * Return tasks matching the active filter.
 */
function getFilteredTasks() {
  if (currentFilter === "active") {
    return tasks.filter((t) => !t.done);
  }
  if (currentFilter === "done") {
    return tasks.filter((t) => t.done);
  }
  return tasks;
}

/**
 * Rebuild the task list UI from the tasks array.
 */
function render() {
  const visibleTasks = getFilteredTasks();
  list.innerHTML = "";

  visibleTasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = task.done ? "task-item done" : "task-item";
    li.dataset.id = String(task.id);

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.dataset.action = "toggle";
    checkbox.setAttribute("aria-label", `Mark "${task.text}" as ${task.done ? "incomplete" : "complete"}`);

    const label = document.createElement("span");
    label.className = "task-text";
    label.textContent = task.text; // textContent prevents HTML injection

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-delete";
    deleteBtn.textContent = "Delete";
    deleteBtn.dataset.action = "delete";

    li.append(checkbox, label, deleteBtn);
    list.appendChild(li);
  });

  const remainingCount = tasks.filter((t) => !t.done).length;
  const completedCount = tasks.length - remainingCount;

  countEl.textContent = `${remainingCount} left`;
  clearBtn.disabled = completedCount === 0;

  if (tasks.length === 0) {
    emptyEl.textContent = "No tasks yet. Add one above.";
    emptyEl.hidden = false;
  } else if (visibleTasks.length === 0) {
    emptyEl.textContent = `No ${currentFilter} tasks.`;
    emptyEl.hidden = false;
  } else {
    emptyEl.hidden = true;
  }
}

/* Add task via Add button or Enter key */
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  const newId = Date.now() + Math.random();
  tasks.push({ id: newId, text, done: false });
  input.value = "";
  save();
  render();
});

/* Event delegation for toggling completion and deleting tasks */
list.addEventListener("click", (event) => {
  const target = event.target;
  const action = target.dataset.action;
  if (!action) return;

  const item = target.closest("li");
  if (!item) return;

  const id = Number(item.dataset.id);

  if (action === "toggle") {
    tasks = tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
  } else if (action === "delete") {
    tasks = tasks.filter((t) => t.id !== id);
  }

  save();
  render();
});

/* Filter buttons: All, Active, Done */
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    filterButtons.forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle("is-active", isActive);
      b.setAttribute("aria-pressed", String(isActive));
    });
    render();
  });
});

/* Clear completed tasks */
clearBtn.addEventListener("click", () => {
  tasks = tasks.filter((t) => !t.done);
  save();
  render();
});

render();
