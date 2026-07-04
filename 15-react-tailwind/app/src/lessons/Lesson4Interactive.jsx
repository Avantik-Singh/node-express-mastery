import LessonShell, { Note } from './LessonShell.jsx';
import SignupCardSolution from '../solutions/SignupCard.jsx';
import SignupCardExercise from '../exercises/SignupCard.jsx';

export default function Lesson4() {
  return (
    <LessonShell
      title="Lesson 4 — States, transitions & dark mode"
      intro="Real UIs react to the user: hover, focus, disabled, and theme. Both cards below have their own dark-mode toggle — make yours work like the target."
      file="src/exercises/SignupCard.jsx"
      target={<SignupCardSolution />}
      yours={<SignupCardExercise />}
    >
      <Note title="State modifiers">
        <code>hover:bg-blue-700</code> on mouse-over · <code>focus:ring-2</code> when
        focused (accessibility!) · <code>disabled:opacity-50</code> when disabled ·{' '}
        <code>active:scale-95</code> while pressed.
      </Note>
      <Note title="Transitions — never let colors snap">
        Add <code>transition-colors</code> (or <code>transition-all</code>) so state
        changes animate smoothly. Control speed with <code>duration-200</code>.
      </Note>
      <Note title="Dark mode with dark:">
        Every class can have a dark variant: <code>bg-white dark:bg-gray-900</code>,{' '}
        <code>text-gray-900 dark:text-gray-100</code>. This app is configured
        (see <code>src/index.css</code>) so <code>dark:</code> activates when a parent
        has the <code>.dark</code> class — the toggle just flips that class with React
        state.
      </Note>
    </LessonShell>
  );
}
