# 15 — React + Tailwind CSS Mastery

Tailwind CSS is a **utility-first** CSS framework: instead of writing CSS files, you compose small single-purpose classes directly in your JSX.

```jsx
// Traditional CSS:                    // Tailwind:
<button className="btn-primary">      <button className="rounded-lg bg-blue-600 px-4 py-2
                                         text-white font-semibold hover:bg-blue-700">
```

Why it wins for React work:
- **No naming things** — no `.card__header--active` debates.
- **No dead CSS** — delete the component, its styles go with it.
- **Constraint-based design** — spacing/colors come from a scale, so UIs look consistent.
- **Co-location** — a component's look and logic live in one file.

## The mental model (read this first!)

Tailwind classes follow a `property-value` pattern:

| Class | CSS it generates | Pattern |
|---|---|---|
| `p-4` | `padding: 1rem` | **p**adding, step **4** on the spacing scale (1 step = 0.25rem) |
| `mt-2` | `margin-top: 0.5rem` | **m**argin-**t**op, step 2 |
| `text-lg` | `font-size: 1.125rem` | text size **lg** |
| `bg-blue-600` | `background-color: #2563eb` | **b**ack**g**round, blue, shade 600 (50=lightest → 950=darkest) |
| `rounded-xl` | `border-radius: 0.75rem` | border radius, size xl |
| `flex gap-4` | `display: flex; gap: 1rem` | layout utilities |

**Modifiers** prefix a class with a condition:

| Prefix | Applies when | Example |
|---|---|---|
| `hover:` | mouse over | `hover:bg-blue-700` |
| `focus:` | element focused | `focus:ring-2` |
| `md:` | screen ≥ 768px | `md:grid-cols-2` |
| `dark:` | dark mode on | `dark:bg-gray-900` |

Prefixes stack: `md:hover:scale-105` = "on medium+ screens, when hovered, scale up 5%".

## Setup from scratch (know this by heart)

This is all it takes to add Tailwind (v4) to any Vite + React app:

```bash
npm create vite@latest my-app -- --template react
cd my-app
npm install tailwindcss @tailwindcss/vite
```

```js
// vite.config.js — add the plugin
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({ plugins: [react(), tailwindcss()] });
```

```css
/* src/index.css — replace everything with: */
@import "tailwindcss";
```

Done. Every utility class now works in your JSX.

## This module's app

```bash
cd 15-react-tailwind/app
npm install     # first time only
npm run dev     # open the printed localhost URL
```

The app has **5 lessons** in a sidebar. Each lesson shows:
- 📖 concept explanations,
- 🎯 the **target UI** (rendered from `src/solutions/`), and
- 🛠️ **your version** (rendered from `src/exercises/` — the files you edit).

Edit the exercise file, save, and watch your version morph into the target (Vite hot-reloads instantly).

| Lesson | You master |
|---|---|
| 1. Utility fundamentals | spacing, typography, colors, borders, shadows |
| 2. Flexbox & Grid | `flex`, `justify-*`, `items-*`, `grid-cols-*`, `gap-*` |
| 3. Responsive design | mobile-first `sm: md: lg:` breakpoints |
| 4. Interactive states | `hover: focus:` transitions, and `dark:` mode |
| 5. Capstone dashboard | everything combined into a real dashboard UI |

**Rule of the game:** only edit files in `src/exercises/`. Compare against `src/solutions/` only after your version matches the target visually.

## Every class is explained

All example and solution code in this module is annotated: each className string has a comment breaking down **what every single class does**. Read them like a textbook — then try to rewrite them from memory.
