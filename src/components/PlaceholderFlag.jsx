import { isPlaceholder } from '../data/profile.js'

// Shown ONLY while running `npm run dev`, next to any link that is still a placeholder.
// It never appears in the production build.
export default function PlaceholderFlag({ value }) {
  if (!import.meta.env.DEV || !isPlaceholder(value)) return null
  return (
    <span className="ml-2 rounded bg-second px-1.5 py-0.5 text-[11px] font-medium text-on-accent" title="Replace this in src/data">
      placeholder
    </span>
  )
}
