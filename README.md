# Interactive To-Do List with LocalStorage

InternCircle Fullstack Web Development — Project 02.

A simple, responsive To-Do List built with semantic HTML, CSS, and vanilla JavaScript.

## Files

```text
todo-app/
├── index.html
├── style.css
├── app.js
└── README.md
```

## How Saving and Loading Works

- All tasks are stored in a single `tasks` array of `{ id, text, done }` objects.
- `save()` serializes `tasks` with `JSON.stringify(tasks)` and writes it to `localStorage` under the `"tasks"` key.
- `load()` reads `localStorage.getItem("tasks")` inside a `try/catch` block, parses it with `JSON.parse`, and validates the array structure so corrupted or missing storage data safely falls back to `[]`.
- `render()` rebuilds the task list from the `tasks` array using `textContent` for user-provided text.

## Running Locally

- **VS Code Live Server:** Open `todo-app/index.html` and click **Go Live**.
- **Python HTTP Server:**
  ```bash
  cd todo-app
  python -m http.server 8000
  ```
  Then open `http://localhost:8000` in your browser.
- **Direct File:** Open `todo-app/index.html` directly in any modern browser.

## Deploying to GitHub Pages

1. Push the `todo-app` files to a public GitHub repository (e.g. `todo-app`).
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)` (or `/todo-app` if deploying from a monorepo), then click **Save**.
5. Open the live GitHub Pages URL once deployment completes.
