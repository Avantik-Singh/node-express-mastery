import { useEffect, useState } from 'react';
import { listTasks, createTask, setTaskDone, deleteTask } from './api.js';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  async function refresh() {
    try {
      setTasks(await listTasks());
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Load tasks once when the component mounts
  useEffect(() => {
    refresh();
  }, []);

  async function handleAdd() {
    if (!text.trim()) return;
    try {
      await createTask(text.trim());
      setText('');
      await refresh();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleToggle(task) {
    await setTaskDone(task._id, !task.done);
    await refresh();
  }

  async function handleDelete(task) {
    await deleteTask(task._id);
    await refresh();
  }

  return (
    <main>
      <h1>MERN Task Manager</h1>
      <p className="subtitle">React + Express + MongoDB, working together.</p>

      <div className="add-row">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          placeholder="What needs doing?"
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      {error && <p className="error">Error: {error} (is the server running?)</p>}
      {loading && <p>Loading…</p>}
      {!loading && tasks.length === 0 && !error && <p>No tasks yet — add one!</p>}

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task._id}>
            <label className={task.done ? 'done' : ''}>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => handleToggle(task)}
              />
              {task.title}
            </label>
            <button className="delete" onClick={() => handleDelete(task)}>
              ✕
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
