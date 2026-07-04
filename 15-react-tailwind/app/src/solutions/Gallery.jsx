// LESSON 3 SOLUTION — a responsive gallery. Resize the window to see it adapt!
const ITEMS = [
  { title: 'Mountains', emoji: '🏔️', color: 'bg-sky-100' },
  { title: 'Forest', emoji: '🌲', color: 'bg-green-100' },
  { title: 'Desert', emoji: '🏜️', color: 'bg-amber-100' },
  { title: 'Ocean', emoji: '🌊', color: 'bg-blue-100' },
  { title: 'City', emoji: '🌆', color: 'bg-purple-100' },
  { title: 'Space', emoji: '🌌', color: 'bg-indigo-100' },
];

export default function Gallery() {
  return (
    <div>
      {/* Header: stacks on phones, one row from sm: up */}
      <div
        className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
        // flex flex-col        phones: title above button (a column)
        // sm:flex-row          ≥640px: switch to a row
        // sm:items-center      ...vertically centered
        // sm:justify-between   ...title left, button right
      >
        <h3 className="text-lg font-bold text-gray-900">Destinations</h3>
        <button className="rounded-md bg-gray-900 px-3 py-1.5 text-sm text-white">
          {/* This label is hidden on phones to save space: */}
          View all
          <span className="hidden sm:inline"> destinations</span>
          {/* hidden sm:inline — invisible below 640px, inline text above */}
        </button>
      </div>

      {/* The responsive grid: 1 → 2 → 3 columns as the screen grows */}
      <div
        className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
        // grid-cols-1        phones: single column (mobile-first default)
        // sm:grid-cols-2     ≥640px: two columns
        // lg:grid-cols-3     ≥1024px: three columns
        // gap-3              spacing at every size
      >
        {ITEMS.map((item) => (
          <div
            key={item.title}
            className={`rounded-lg border border-gray-200 p-4 text-center ${item.color}`}
          >
            <div
              className="text-3xl sm:text-4xl"
              // even font sizes can be responsive: bigger emoji on bigger screens
            >
              {item.emoji}
            </div>
            <p className="mt-2 text-sm font-medium text-gray-800">{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
