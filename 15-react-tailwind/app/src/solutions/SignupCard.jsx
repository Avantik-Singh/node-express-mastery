// LESSON 4 SOLUTION — hover/focus states, transitions, and dark mode.
import { useState } from 'react';

export default function SignupCard() {
  const [dark, setDark] = useState(false);
  const [email, setEmail] = useState('');

  return (
    // THE DARK MODE TRICK: putting .dark on this wrapper activates every
    // dark: class inside it (configured in src/index.css).
    <div className={dark ? 'dark' : ''}>
      <div
        className="rounded-xl border border-gray-200 bg-white p-6 transition-colors dark:border-gray-700 dark:bg-gray-900"
        // bg-white dark:bg-gray-900       light/dark surface
        // border-gray-200 dark:border-gray-700   borders need dark variants too!
        // transition-colors               theme switch animates instead of snapping
      >
        {/* Header row with the theme toggle */}
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            Create account
          </h3>
          <button
            onClick={() => setDark(!dark)}
            className="rounded-full border border-gray-300 px-3 py-1 text-xs text-gray-600 transition-colors hover:bg-gray-100 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
            // modifiers STACK: dark:hover:bg-gray-800 = "in dark mode, on hover"
          >
            {dark ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>

        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Start your 30-day free trial.
        </p>

        <label className="mt-4 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 transition-shadow focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
            // focus:outline-none          remove the browser default outline...
            // focus:ring-2 focus:ring-blue-200 focus:border-blue-500
            //                              ...and replace it with a styled ring
            //                              (NEVER remove focus styles without replacing them!)
            // transition-shadow           the ring fades in smoothly
          />
        </label>

        <button
          disabled={!email.includes('@')}
          className="mt-4 w-full rounded-md bg-blue-600 py-2 text-sm font-semibold text-white transition-all duration-200 hover:bg-blue-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
          // hover:bg-blue-700            darken on hover
          // active:scale-95              shrink 5% while pressed = tactile feel
          // disabled:opacity-50          faded when disabled (type an email to enable!)
          // disabled:cursor-not-allowed  cursor communicates the state
          // transition-all duration-200  all of it animates in 200ms
        >
          Sign up
        </button>
      </div>
    </div>
  );
}
