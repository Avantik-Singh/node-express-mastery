// EXERCISE 4: add states, transitions, and dark mode.
// The React logic is done — you only add Tailwind classes.
//
// Checklist:
//  wrapper div:  (done for you — it applies .dark when toggled)
//  card div:     rounded-xl border p-6, light: bg-white border-gray-200,
//                dark: dark:bg-gray-900 dark:border-gray-700, transition-colors
//  header div:   flex items-center justify-between
//  h3:           text-lg font-bold text-gray-900 dark:text-white
//  toggle btn:   rounded-full border px-3 py-1 text-xs, gray borders/text with
//                dark variants, hover:bg-gray-100 dark:hover:bg-gray-800,
//                transition-colors
//  subtitle p:   mt-1 text-sm text-gray-500 dark:text-gray-400
//  label:        mt-4 block text-sm font-medium text-gray-700 dark:text-gray-300
//  input:        mt-1 w-full rounded-md border px-3 py-2 text-sm +
//                focus:outline-none focus:ring-2 focus:ring-blue-200
//                focus:border-blue-500 + dark:bg-gray-800 dark:border-gray-600
//                dark:text-white + transition-shadow
//  submit btn:   mt-4 w-full rounded-md bg-blue-600 py-2 text-sm font-semibold
//                text-white + hover:bg-blue-700 active:scale-95
//                disabled:opacity-50 disabled:cursor-not-allowed
//                transition-all duration-200
import { useState } from 'react';

export default function SignupCard() {
  const [dark, setDark] = useState(false);
  const [email, setEmail] = useState('');

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="">
        <div className="">
          <h3 className="">Create account</h3>
          <button onClick={() => setDark(!dark)} className="">
            {dark ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>

        <p className="">Start your 30-day free trial.</p>

        <label className="">
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className=""
          />
        </label>

        <button disabled={!email.includes('@')} className="">
          Sign up
        </button>
      </div>
    </div>
  );
}
