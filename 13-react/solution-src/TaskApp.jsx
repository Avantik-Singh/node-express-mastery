import { useState } from 'react';
import TaskList from './TaskList.jsx';

export default function TaskApp() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState('');

  function addTask() {
    if (!text.trim()) return;
    setTasks([...tasks, { id: Date.now(), title: text.trim(), done: false }]);
    setText('');
  }

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && addTask()}
        placeholder="What needs doing?"
      />
      <button onClick={addTask}>Add</button>
      <TaskList tasks={tasks} />
    </div>
  );
}
