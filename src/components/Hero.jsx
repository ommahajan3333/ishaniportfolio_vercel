import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile.js'
import useGoTo from '../hooks/useGoTo.js'
import { C, Person } from './ProjectVisual.jsx'

// Shown when motion is reduced, and the first figures flagged otherwise. Illustrative only.
const STATIC_FLAGS = [6, 19, 33, 47, 58, 71, 84, 92]
const MAX_FLAGGED = 9

// Live flags: a random employee turns amber for a few seconds, then returns to normal,
// like an early-warning signal that comes and goes.
function useLiveFlags() {
  const [flags, setFlags] = useState(() => new Set())
  const timers = useRef([])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFlags(new Set(STATIC_FLAGS))
      return undefined
    }
    const later = (fn, ms) => timers.current.push(setTimeout(fn, ms))
    const flag = (i) => {
      setFlags((s) => (s.size >= MAX_FLAGGED || s.has(i) ? s : new Set(s).add(i)))
      later(() => setFlags((s) => {
        const n = new Set(s)
        n.delete(i)
        return n
      }), 2600 + Math.random() * 2600)
    }
    // after the figures have filled in, flag the first few one by one, then keep it going
    STATIC_FLAGS.slice(0, 5).forEach((i, k) => later(() => flag(i), 1500 + k * 220))
    let interval
    later(() => {
      interval = setInterval(() => flag(Math.floor(Math.random() * 100)), 700)
    }, 3200)
    return () => {
      timers.current.forEach(clearTimeout)
      timers.current = []
      clearInterval(interval)
    }
  }, [])

  return flags
}

function Grid({ cols, flags, className }) {
  const rows = 100 / cols
  return (
    <svg viewBox={`0 0 ${(cols - 1) * 28 + 20} ${(rows - 1) * 52 + 40}`} className={`people w-full ${className}`} aria-hidden="true">
      {Array.from({ length: 100 }, (_, i) => (
        <g key={i} className="fig" data-on={flags.has(i) || undefined} style={{ animationDelay: `${400 + (i % cols) * 28 + Math.floor(i / cols) * 40}ms` }}>
          <g transform={`translate(${(i % cols) * 28} ${Math.floor(i / cols) * 52})`}>
            <rect width="20" height="40" fill="transparent" />
            <Person fill={null} />
          </g>
        </g>
      ))}
    </svg>
  )
}

const Key = ({ fill }) => (
  <svg viewBox="0 0 20 40" className="h-5 w-2.5 shrink-0" aria-hidden="true">
    <Person fill={fill} />
  </svg>
)

export default function Hero() {
  const goTo = useGoTo()
  const flags = useLiveFlags()

  return (
    <section id="top" className="wrap pb-14 pt-28 md:pt-32">
      <h1 className="overflow-hidden pb-[0.12em] text-[clamp(3rem,8vw,6rem)] font-medium leading-[0.95] tracking-tight">
        <span className="load-rise block">{profile.name}</span>
      </h1>
      <div className="load-fade" style={{ animationDelay: '250ms' }}>
        <p className="mt-5 max-w-[30ch] font-serif text-[clamp(1.4rem,2.6vw,2rem)] leading-snug">{profile.headline}</p>
        <p className="mt-5 max-w-[62ch] text-graphite">{profile.intro}</p>
        <p className="mt-5 font-medium">
          {profile.role}, {profile.organisation}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button onClick={() => goTo('projects')} className="btn">
            See the work
          </button>
          <a href={`mailto:${profile.links.email}`} className="btn-line">
            Email me
          </a>
        </div>
      </div>

      <figure className="mt-12 md:mt-14">
        {/* 25 x 4 on wide screens, 20 x 5 on phones so each figure stays legible */}
        <Grid cols={25} flags={flags} className="hidden sm:block" />
        <Grid cols={20} flags={flags} className="sm:hidden" />
        <figcaption className="load-fade mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] text-graphite" style={{ animationDelay: '1200ms' }}>
          <span className="flex items-center gap-2">
            <Key fill={C.ink} /> One figure, one employee
          </span>
          <span className="flex items-center gap-2">
            <Key fill={C.accent} /> Flagged as likely to leave: <strong className="w-[2ch] font-medium text-ink">{flags.size}</strong>
          </span>
          <span>An illustration of what an early-warning model gives HR: a short list, while there is still time to talk.</span>
        </figcaption>
      </figure>
    </section>
  )
}
