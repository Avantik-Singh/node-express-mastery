// EXERCISE 2: lay out the navbar with FLEX and the plans with GRID.
// Only add Tailwind classes — don't change the structure.
//
// Checklist:
//  nav:        flex, items-center, justify-between, bg-gray-900, rounded-lg, px-4 py-3
//  logo span:  font-bold text-white
//  links div:  flex gap-4 text-sm text-gray-300
//  plans div:  mt-6, grid with 3 columns, gap-4
//  each card:  flex flex-col, rounded-lg, border border-gray-200, p-4
//              (bonus: highlight the popular plan with border-blue-500 ring-2 ring-blue-200)
//  name h4:    text-sm font-semibold text-gray-900
//  price p:    mt-1 text-2xl font-bold text-gray-900
//  features ul: mt-3 space-y-1 text-sm text-gray-600
//  button:     mt-auto (pushes to bottom!), w-full, rounded-md, bg-blue-600,
//              py-2, text-sm font-medium text-white
const PLANS = [
  { name: 'Free', price: '$0', features: ['1 project', 'Community support'] },
  { name: 'Pro', price: '$12', features: ['Unlimited projects', 'Email support'], popular: true },
  { name: 'Team', price: '$49', features: ['Everything in Pro', 'SSO & audit logs'] },
];

export default function PricingGrid() {
  return (
    <div>
      <nav className="">
        <span className="">Acme</span>
        <div className="">
          <span>Docs</span>
          <span>Pricing</span>
          <span>Login</span>
        </div>
      </nav>

      <div className="">
        {PLANS.map((plan) => (
          <div key={plan.name} className="">
            <h4 className="">{plan.name}</h4>
            <p className="">
              {plan.price}
              <span className="">/mo</span>
            </p>
            <ul className="">
              {plan.features.map((f) => (
                <li key={f}>✓ {f}</li>
              ))}
            </ul>
            <button className="">Choose {plan.name}</button>
          </div>
        ))}
      </div>
    </div>
  );
}
