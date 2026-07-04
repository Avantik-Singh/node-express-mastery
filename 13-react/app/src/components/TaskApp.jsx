import { useState } from 'react';
import TaskList from './TaskList.jsx';

// TODO 4 (forms + state updates): a mini task manager:
//   - keep tasks in state: useState([])  (each task: { id, title, done })
//   - an <input> whose value lives in state too (a "controlled input")
//   - an "Add" button that appends { id: Date.now(), title: text, done: false }
//     and clears the input. Ignore empty input.
//   - reuse your <TaskList tasks={tasks} /> from TODO 3 to display them
//
// Hints:
//   const [tasks, setTasks] = useState([]);
//   const [text, setText] = useState('');
//   <input value={text} onChange={(e) => setText(e.target.value)} />
//   setTasks([...tasks, newTask]);   // never push into state directly!
export default function TaskApp() {
  return <p className="todo-placeholder">TODO: implement TaskApp</p>;
}
