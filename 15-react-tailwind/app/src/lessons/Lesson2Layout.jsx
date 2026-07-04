import LessonShell, { Note } from './LessonShell.jsx';
import PricingGridSolution from '../solutions/PricingGrid.jsx';
import PricingGridExercise from '../exercises/PricingGrid.jsx';

export default function Lesson2() {
  return (
    <LessonShell
      title="Lesson 2 — Flexbox & Grid"
      intro="Two layout systems: flex for one-dimensional rows/columns, grid for two-dimensional layouts. You'll build a navbar + pricing grid."
      file="src/exercises/PricingGrid.jsx"
      target={<PricingGridSolution />}
      yours={<PricingGridExercise />}
    >
      <Note title="Flexbox in 5 classes">
        <code>flex</code> makes children line up in a row. <code>justify-between</code>{' '}
        spreads them along the main axis (also: <code>justify-center/start/end</code>).{' '}
        <code>items-center</code> aligns on the cross axis. <code>gap-4</code> spaces
        children. <code>flex-col</code> switches to a column.
      </Note>
      <Note title="Grid in 3 classes">
        <code>grid grid-cols-3 gap-4</code> = 3 equal columns with 1rem gaps. A child
        can span with <code>col-span-2</code>. Rows work the same: <code>grid-rows-*</code>.
      </Note>
      <Note title="When to use which?">
        Row of items (navbar, button group, icon + label)? → <strong>flex</strong>. A
        2-D arrangement (card grids, dashboards, galleries)? → <strong>grid</strong>.
      </Note>
    </LessonShell>
  );
}
