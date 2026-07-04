// LESSON 5 SOLUTION — a mini analytics dashboard, every technique combined.

const STATS = [
  { label: 'Revenue', value: '$12,4k', change: '+12%', up: true },
  { label: 'Users', value: '1,893', change: '+4%', up: true },
  { label: 'Churn', value: '2.1%', change: '-0.4%', up: false },
];

const SALES = [
  { day: 'Mon', pct: 45 },
  { day: 'Tue', pct: 70 },
  { day: 'Wed', pct: 55 },
  { day: 'Thu', pct: 90 },
  { day: 'Fri', pct: 65 },
];

const ACTIVITY = [
  { user: 'Ada', action: 'upgraded to Pro', time: '2m ago' },
  { user: 'Linus', action: 'invited 3 teammates', time: '1h ago' },
  { user: 'Grace', action: 'created a project', time: '3h ago' },
];

// A small reusable piece: in React+Tailwind, COMPONENTS are your reuse unit.
function StatCard({ label, value, change, up }) {
  return (
    <div
      className="rounded-lg border border-gray-200 bg-white p-4 transition-shadow hover:shadow-md"
      // hover:shadow-md + transition-shadow: cards lift subtly on hover
    >
      <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
        {/* uppercase tracking-wide: classic small-caps label look */}
        {label}
      </p>
      <div className="mt-1 flex items-baseline justify-between">
        {/* items-baseline aligns the big number and small badge on their text baseline */}
        <span className="text-2xl font-bold text-gray-900">{value}</span>
        <span
          className={`rounded-full px-2 py-0.5 text-xs font-medium ${
            up ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}
          // conditional color pair: green for good, red for bad
        >
          {change}
        </span>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="space-y-4">
      {/* space-y-4: even vertical rhythm between all dashboard sections */}

      {/* Stats row: 1 column on phones, 3 from md: up */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {STATS.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      {/* Chart card */}
      <div className="rounded-lg border border-gray-200 bg-white p-4">
        <h4 className="text-sm font-semibold text-gray-900">Weekly sales</h4>
        <div
          className="mt-4 flex h-32 items-end gap-2"
          // h-32       fixed chart height
          // items-end  bars grow UP from the bottom edge
          // gap-2      space between bars
        >
          {SALES.map((bar) => (
            <div
              key={bar.day}
              className="flex h-full flex-1 flex-col items-center justify-end gap-1"
              // flex-1       every bar column takes equal width
              // h-full       fill the chart's h-32 — the bar's % height needs this!
              // justify-end  bar + label sit at the bottom of the column
            >
              <div
                className="w-full rounded-t bg-blue-500 transition-colors hover:bg-blue-600"
                style={{ height: `${bar.pct}%` }}
                // arbitrary per-datum values (height %) go in the style prop;
                // Tailwind handles everything static (color, rounding, hover)
              />
              <span className="text-xs text-gray-500">{bar.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Activity feed */}
      <div className="rounded-lg border border-gray-200 bg-white p-4">
        <h4 className="text-sm font-semibold text-gray-900">Recent activity</h4>
        <ul className="mt-2 divide-y divide-gray-100">
          {/* divide-y: automatic 1px separators BETWEEN list items */}
          {ACTIVITY.map((a) => (
            <li key={a.user} className="flex items-center gap-3 py-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                {a.user[0]}
              </span>
              <p className="flex-1 text-sm text-gray-700">
                <span className="font-medium text-gray-900">{a.user}</span> {a.action}
              </p>
              <span className="text-xs text-gray-400">{a.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
