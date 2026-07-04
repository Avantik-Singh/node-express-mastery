import Welcome from './components/Welcome.jsx';
import Counter from './components/Counter.jsx';
import TaskList from './components/TaskList.jsx';
import TaskApp from './components/TaskApp.jsx';

export default function App() {
  return (
    <main>
      <h1>React Fundamentals</h1>
      <p>Complete each TODO component and watch this page come alive.</p>

      <section>
        <h2>1. Props — Welcome</h2>
        <Welcome name="Ada" />
        <Welcome name="Linus" />
      </section>

      <section>
        <h2>2. State — Counter</h2>
        <Counter />
      </section>

      <section>
        <h2>3. Lists — TaskList</h2>
        <TaskList
          tasks={[
            { id: 1, title: 'Learn JSX', done: true },
            { id: 2, title: 'Master useState', done: false },
            { id: 3, title: 'Conquer MERN', done: false },
          ]}
        />
      </section>

      <section>
        <h2>4. Everything together — TaskApp</h2>
        <TaskApp />
      </section>
    </main>
  );
}
