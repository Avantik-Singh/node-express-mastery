// EXERCISE 3: make this gallery responsive. Resize the window to test!
// Only add Tailwind classes — don't change the structure.
//
// Checklist:
//  header div:  a COLUMN on phones (flex flex-col gap-2), a ROW from sm: up
//               with items centered and title/button pushed apart
//               (sm:flex-row sm:items-center sm:justify-between)
//  h3:          text-lg font-bold text-gray-900
//  button:      rounded-md bg-gray-900 px-3 py-1.5 text-sm text-white
//  inner span:  hidden on phones, inline from sm: up (hidden sm:inline)
//  grid div:    mt-4, grid, gap-3 — 1 column on phones, 2 from sm:, 3 from lg:
//  each card:   rounded-lg border border-gray-200 p-4 text-center + item.color
//  emoji div:   text-3xl, and text-4xl from sm: up
//  title p:     mt-2 text-sm font-medium text-gray-800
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
      <div className="">
        <h3 className="">Destinations</h3>
        <button className="">
          View all
          <span className=""> destinations</span>
        </button>
      </div>

      <div className="">
        {ITEMS.map((item) => (
          <div key={item.title} className={` ${item.color}`}>
            <div className="">{item.emoji}</div>
            <p className="">{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
