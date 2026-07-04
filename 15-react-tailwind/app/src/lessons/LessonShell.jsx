// Shared layout for every lesson page: explanation on top,
// then Target (solution) and Your version (exercise) side by side.
export default function LessonShell({ title, intro, children, target, yours, file }) {
  return (
    <div className="mx-auto max-w-5xl">
      <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      <p className="mt-2 text-gray-600">{intro}</p>

      {/* Free-form explanation blocks the lesson passes in */}
      {children}

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section>
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-green-700">
            🎯 Target
          </h3>
          <div className="rounded-xl border-2 border-green-200 bg-white p-6">{target}</div>
        </section>
        <section>
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-amber-700">
            🛠️ Your version — edit <code className="rounded bg-amber-50 px-1">{file}</code>
          </h3>
          <div className="rounded-xl border-2 border-dashed border-amber-300 bg-white p-6">
            {yours}
          </div>
        </section>
      </div>
    </div>
  );
}

// Small helper for concept callout boxes inside lessons.
export function Note({ title, children }) {
  return (
    <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">
      <strong className="block">{title}</strong>
      <div className="mt-1">{children}</div>
    </div>
  );
}
