// LESSON 2 SOLUTION — flex navbar + grid of pricing cards, every class explained.
const PLANS = [
  { name: 'Free', price: '$0', features: ['1 project', 'Community support'] },
  { name: 'Pro', price: '$12', features: ['Unlimited projects', 'Email support'], popular: true },
  { name: 'Team', price: '$49', features: ['Everything in Pro', 'SSO & audit logs'] },
];

export default function PricingGrid() {
  return (
    <div>
      {/* ===== Navbar: FLEX — one row, logo left, links right ===== */}
      <nav
        className="flex items-center justify-between rounded-lg bg-gray-900 px-4 py-3"
        // flex               children in a row
        // items-center       vertically center them (cross axis)
        // justify-between    logo pushed left, links pushed right (main axis)
        // bg-gray-900        near-black bar; px-4 py-3 = inner spacing
      >
        <span className="font-bold text-white">Acme</span>
        <div
          className="flex gap-4 text-sm text-gray-300"
          // nested flex: the links themselves are a row with 1rem gaps
        >
          <span>Docs</span>
          <span>Pricing</span>
          <span>Login</span>
        </div>
      </nav>

      {/* ===== Pricing: GRID — 3 equal columns ===== */}
      <div
        className="mt-6 grid grid-cols-3 gap-4"
        // grid grid-cols-3   3 equal-width columns
        // gap-4              1rem gap between ALL cards (rows and columns)
      >
        {PLANS.map((plan) => (
          <div
            key={plan.name}
            className={`flex flex-col rounded-lg border p-4 ${
              plan.popular
                ? 'border-blue-500 ring-2 ring-blue-200' // highlight the popular plan
                : 'border-gray-200'
            }`}
            // flex flex-col      stack contents vertically...
            // (see mt-auto below for why the card is a flex column)
          >
            <h4 className="text-sm font-semibold text-gray-900">{plan.name}</h4>
            <p className="mt-1 text-2xl font-bold text-gray-900">
              {plan.price}
              <span className="text-sm font-normal text-gray-500">/mo</span>
            </p>
            <ul className="mt-3 space-y-1 text-sm text-gray-600">
              {/* space-y-1: vertical spacing BETWEEN list items without margins on each */}
              {plan.features.map((f) => (
                <li key={f}>✓ {f}</li>
              ))}
            </ul>
            <button
              className="mt-auto w-full rounded-md bg-blue-600 py-2 text-sm font-medium text-white"
              // mt-auto   THE flex-column trick: pushes the button to the bottom,
              //           so buttons align across cards of different heights.
              // w-full    stretch to the card's width
            >
              Choose {plan.name}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
