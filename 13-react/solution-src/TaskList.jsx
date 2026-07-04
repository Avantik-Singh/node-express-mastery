export default function TaskList({ tasks }) {
  if (tasks.length === 0) return <p>No tasks yet</p>;
  return (
    <ul>
      {tasks.map((t) => (
        <li key={t.id} className={t.done ? 'done' : ''}>
          {t.title}
        </li>
      ))}
    </ul>
  );
}
