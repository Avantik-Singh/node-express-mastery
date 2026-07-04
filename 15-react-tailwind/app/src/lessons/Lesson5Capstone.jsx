import LessonShell, { Note } from './LessonShell.jsx';
import DashboardSolution from '../solutions/Dashboard.jsx';
import DashboardExercise from '../exercises/Dashboard.jsx';

export default function Lesson5() {
  return (
    <LessonShell
      title="Lesson 5 — Capstone: analytics dashboard"
      intro="Everything combined: cards, flex, grid, responsive columns, hover states, badges, and a bar chart built purely with divs and Tailwind. Build yours to match."
      file="src/exercises/Dashboard.jsx"
      target={<DashboardSolution />}
      yours={<DashboardExercise />}
    >
      <Note title="Reusable component + Tailwind pattern">
        Notice how the solution defines a small <code>StatCard</code> component and
        maps over data. In React+Tailwind codebases you get reuse from{' '}
        <strong>components</strong>, not from CSS classes — repeated utility strings
        are fine because they live in exactly one component.
      </Note>
      <Note title="Charts with pure divs">
        The bar chart is just a flex row of divs with percentage heights
        (via the style prop) — no chart library. Height utilities + rounded tops +
        hover states get you surprisingly far.
      </Note>
    </LessonShell>
  );
}
