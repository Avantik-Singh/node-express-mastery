// EXERCISE 5 (capstone): build the dashboard to match the target.
// The data and structure are provided — you add all the Tailwind classes,
// and extract a reusable StatCard component when you're ready.
//
// Checklist (section by section):
//  root div:      space-y-4 (vertical rhythm between sections)
//  stats grid:    grid gap-4, 1 column on phones, md:grid-cols-3
//  stat card:     rounded-lg border border-gray-200 bg-white p-4,
//                 hover:shadow-md transition-shadow
//    label p:     text-xs font-medium uppercase tracking-wide text-gray-500
//    value row:   mt-1 flex items-baseline justify-between
//    value span:  text-2xl font-bold text-gray-900
//    change span: rounded-full px-2 py-0.5 text-xs font-medium +
//                 (up ? green-100/green-700 : red-100/red-700 bg/text pair)
//  chart card:    rounded-lg border border-gray-200 bg-white p-4
//    title h4:    text-sm font-semibold text-gray-900
//    bars row:    mt-4 flex h-32 items-end gap-2
//    bar column:  flex h-full flex-1 flex-col items-center justify-end gap-1
//                 (h-full matters: the bar's % height is relative to the column!)
//    bar div:     w-full rounded-t bg-blue-500 hover:bg-blue-600
//                 transition-colors (height % is already set via style)
//    day span:    text-xs text-gray-500
//  activity card: rounded-lg border border-gray-200 bg-white p-4
//    list ul:     mt-2 divide-y divide-gray-100
//    list li:     flex items-center gap-3 py-2
//    avatar span: flex h-8 w-8 items-center justify-center rounded-full
//                 bg-blue-100 text-xs font-bold text-blue-700
//    text p:      flex-1 text-sm text-gray-700 (name span: font-medium text-gray-900)
//    time span:   text-xs text-gray-400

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

export default function Dashboard() {
  return (
    <div className="">
      <div className="">
        {STATS.map((s) => (
          <div key={s.label} className="">
            <p className="">{s.label}</p>
            <div className="">
              <span className="">{s.value}</span>
              <span className="">{s.change}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="">
        <h4 className="">Weekly sales</h4>
        <div className="">
          {SALES.map((bar) => (
            <div key={bar.day} className="">
              <div className="" style={{ height: `${bar.pct}%` }} />
              <span className="">{bar.day}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="">
        <h4 className="">Recent activity</h4>
        <ul className="">
          {ACTIVITY.map((a) => (
            <li key={a.user} className="">
              <span className="">{a.user[0]}</span>
              <p className="">
                <span className="">{a.user}</span> {a.action}
              </p>
              <span className="">{a.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
