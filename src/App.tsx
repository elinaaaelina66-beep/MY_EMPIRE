import { Link, Route, Routes } from 'react-router-dom'

const sections = [
  'Dashboard', 'Goals', 'Tasks', 'Calendar', 'Health', 'Finance', 'Projects',
  'Education', 'Languages', 'Nutrition', 'Personal Growth', 'Mental Wellness',
  'Social', 'Hobbies', 'Travel', 'Reports', 'AI', 'Settings',
]

function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <p className="text-sm uppercase tracking-[0.3em] text-champagne-gold">Life Operating System</p>
      <h1 className="mt-3 text-5xl font-bold text-white">MY EMPIRE</h1>
      <p className="mt-4 max-w-2xl text-neutral-400">
        Plan, organise and grow every area of your life in one place. The sections below are on the way.
      </p>
      <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {sections.map((name) => (
          <li
            key={name}
            className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-4 text-neutral-200 transition hover:border-burgundy"
          >
            {name}
          </li>
        ))}
      </ul>
    </main>
  )
}

function NotFound() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-3xl font-bold text-white">Page not found</h1>
      <Link to="/" className="mt-4 inline-block text-champagne-gold underline">
        Back to home
      </Link>
    </main>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
