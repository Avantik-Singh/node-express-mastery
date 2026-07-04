import { useState } from 'react';
import Lesson1 from './lessons/Lesson1Utilities.jsx';
import Lesson2 from './lessons/Lesson2Layout.jsx';
import Lesson3 from './lessons/Lesson3Responsive.jsx';
import Lesson4 from './lessons/Lesson4Interactive.jsx';
import Lesson5 from './lessons/Lesson5Capstone.jsx';

const LESSONS = [
  { id: 1, title: '1. Utility fundamentals', component: Lesson1 },
  { id: 2, title: '2. Flexbox & Grid', component: Lesson2 },
  { id: 3, title: '3. Responsive design', component: Lesson3 },
  { id: 4, title: '4. States & dark mode', component: Lesson4 },
  { id: 5, title: '5. Capstone dashboard', component: Lesson5 },
];

export default function App() {
  const [activeId, setActiveId] = useState(1);
  const Active = LESSONS.find((l) => l.id === activeId).component;

  return (
    // min-h-screen: at least full viewport height | flex: sidebar + content side by side
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar: fixed width (w-64), white bg, right border, own scroll */}
      <aside className="w-64 shrink-0 border-r border-gray-200 bg-white p-4">
        <h1 className="text-lg font-bold text-gray-900">Tailwind Mastery</h1>
        <p className="mt-1 text-xs text-gray-500">
          Edit <code className="rounded bg-gray-100 px-1">src/exercises/</code> to
          match each target.
        </p>
        <nav className="mt-4 space-y-1">
          {LESSONS.map((lesson) => (
            <button
              key={lesson.id}
              onClick={() => setActiveId(lesson.id)}
              // Conditional classes: template string picks the active style.
              className={`block w-full rounded-md px-3 py-2 text-left text-sm transition-colors ${
                lesson.id === activeId
                  ? 'bg-blue-600 text-white' // active: solid blue
                  : 'text-gray-700 hover:bg-gray-100' // inactive: subtle hover
              }`}
            >
              {lesson.title}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main content: flex-1 takes the remaining width */}
      <main className="flex-1 overflow-y-auto p-8">
        <Active />
      </main>
    </div>
  );
}
