# 13 — React Fundamentals (the R in MERN)

React builds user interfaces out of **components** — functions that return HTML-like **JSX** and re-render automatically when their data changes.

## Core concepts

### Components & JSX
```jsx
function Welcome({ name }) {            // props come in as an argument
  return <h1>Hello, {name}!</h1>;      // JSX: JS expressions inside {}
}
// used as: <Welcome name="Ada" />
```

### State — `useState`
```jsx
const [count, setCount] = useState(0);
// calling setCount(...) updates the value AND re-renders the component.
// NEVER mutate state directly (count++ won't re-render).
```

### Effects — `useEffect`
```jsx
useEffect(() => {
  fetchTasks().then(setTasks);   // runs after render
}, []);                          // [] = run once on mount
```

### Lists & conditional rendering
```jsx
{tasks.length === 0 && <p>No tasks yet</p>}
{tasks.map((t) => <li key={t._id}>{t.title}</li>)}   // key is required!
```

### Fetching from your Express API
```jsx
const res = await fetch('/api/tasks');
const tasks = await res.json();
```
(The Vite dev server proxies `/api` to your Express server — see `vite.config.js`.)

## This module's project

`app/` is a Vite + React project with a working shell and **four TODO components** in `src/`. Complete them to build a working counter and a task list UI.

```bash
cd 13-react/app
npm install     # first time only
npm run dev     # open the printed localhost URL
```

The page shows your components as you complete each TODO — instant visual feedback. The finished versions are in `solution-src/` if you get stuck.

Work through the TODOs in this order:
1. `src/components/Welcome.jsx` — props
2. `src/components/Counter.jsx` — state
3. `src/components/TaskList.jsx` — lists + conditional rendering
4. `src/components/TaskApp.jsx` — state + forms + everything together

## Where's the backend?

This module uses in-memory data so you can focus on React. In module 14 you'll connect a React frontend to your real Express + MongoDB API.
