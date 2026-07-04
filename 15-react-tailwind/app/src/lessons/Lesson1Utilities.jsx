import LessonShell, { Note } from './LessonShell.jsx';
import ProfileCardSolution from '../solutions/ProfileCard.jsx';
import ProfileCardExercise from '../exercises/ProfileCard.jsx';

export default function Lesson1() {
  return (
    <LessonShell
      title="Lesson 1 — Utility fundamentals"
      intro="Spacing, typography, colors, borders, and shadows: the vocabulary you'll use in every component you ever build."
      file="src/exercises/ProfileCard.jsx"
      target={<ProfileCardSolution />}
      yours={<ProfileCardExercise />}
    >
      <Note title="The spacing scale: 1 step = 0.25rem = 4px">
        <code>p-4</code> = padding 16px on all sides. Directions: <code>pt pr pb pl</code>{' '}
        (top/right/bottom/left), <code>px</code> (left+right), <code>py</code> (top+bottom).
        Margin works identically with <code>m</code>. Negative margins: <code>-mt-2</code>.
      </Note>
      <Note title="Typography">
        Size: <code>text-xs / sm / base / lg / xl / 2xl…</code> · Weight:{' '}
        <code>font-normal / medium / semibold / bold</code> · Color:{' '}
        <code>text-gray-500</code> (50 lightest → 950 darkest).
      </Note>
      <Note title="Boxes">
        Background <code>bg-white</code>, border <code>border border-gray-200</code>{' '}
        (first enables it, second colors it), radius <code>rounded-lg/xl/full</code>,
        shadow <code>shadow-sm/md/lg</code>.
      </Note>
    </LessonShell>
  );
}
