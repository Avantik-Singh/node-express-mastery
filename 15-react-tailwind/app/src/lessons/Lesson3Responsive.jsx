import LessonShell, { Note } from './LessonShell.jsx';
import GallerySolution from '../solutions/Gallery.jsx';
import GalleryExercise from '../exercises/Gallery.jsx';

export default function Lesson3() {
  return (
    <LessonShell
      title="Lesson 3 — Responsive design"
      intro="Tailwind is mobile-first: unprefixed classes apply everywhere; prefixed classes kick in at a breakpoint AND UP. Resize your browser window to test this lesson!"
      file="src/exercises/Gallery.jsx"
      target={<GallerySolution />}
      yours={<GalleryExercise />}
    >
      <Note title="The breakpoints">
        <code>sm:</code> ≥640px · <code>md:</code> ≥768px · <code>lg:</code> ≥1024px ·{' '}
        <code>xl:</code> ≥1280px. So <code>grid-cols-1 md:grid-cols-3</code> means
        "1 column by default (phones), 3 columns from 768px up".
      </Note>
      <Note title="Mobile-first thinking">
        Design the phone layout with unprefixed classes FIRST, then layer on
        breakpoint overrides for bigger screens. Never write{' '}
        <code>lg:grid-cols-3</code> without deciding what phones get.
      </Note>
      <Note title="Show/hide per screen size">
        <code>hidden md:block</code> = hidden on phones, visible from md up.{' '}
        <code>md:hidden</code> = the reverse (e.g. a hamburger menu button).
      </Note>
    </LessonShell>
  );
}
