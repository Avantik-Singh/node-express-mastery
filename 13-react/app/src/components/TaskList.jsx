// TODO 3 (lists + conditional rendering): given a `tasks` prop
// (array of { id, title, done }):
//   - if the array is empty, render <p>No tasks yet</p>
//   - otherwise render a <ul> with an <li> per task (key={task.id}!)
//   - give completed tasks className="done" so they show struck through
// Hint: {tasks.map((t) => <li key={t.id} className={t.done ? 'done' : ''}>{t.title}</li>)}
export default function TaskList({ tasks }) {
  return <p className="todo-placeholder">TODO: implement TaskList</p>;
}
