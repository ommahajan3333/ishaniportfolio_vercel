import { navItems, profile } from '../data/profile.js'
import useGoTo from '../hooks/useGoTo.js'

// A small analytics dashboard, drawn without numbers: a monthly trend with target,
// a conversion funnel and a cohort retention heatmap. Shapes only, so nothing reads as real data.
const noise = (i) => (Math.sin(i * 12.9898) * 43758.5453) % 1 // fixed pseudo-random, roughly -1..1

// trend: 16 monthly bars rising with some noise
const BARS = Array.from({ length: 16 }, (_, i) => 30 + i * 3.1 + noise(i) * 9)
const barX = (i) => i * 27.5
const TREND = `M${barX(0) + 10} ${100 - 30} L${barX(15) + 10} ${100 - (30 + 15 * 3.1)}`

// funnel: five stages, each narrower
const FUNNEL = [220, 172, 130, 94, 62]

// cohort heatmap: row r is a cohort, column c months since start; older cohorts have fewer columns
const COHORTS = 6
const MONTHS = 8

function DashboardStrip() {
  return (
    <svg viewBox="0 0 1000 104" className="dash w-full" aria-hidden="true">
      {/* trend with target */}
      <g>
        {BARS.map((h, i) => (
          <rect
            key={i}
            x={barX(i)}
            y={100 - h}
            width="20"
            height={h}
            className={`mark grow ${i === BARS.length - 1 ? 'fill-accent' : 'fill-cream/25'}`}
            style={{ animationDelay: `${i * 45}ms` }}
          />
        ))}
        <line x1="0" x2="440" y1="30" y2="30" className="stroke-cream/30" strokeDasharray="4 6" />
        <path d={TREND} className="stroke-accent" strokeWidth="2" fill="none" />
        <path d={TREND} pathLength="100" className="signal stroke-cream" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>

      {/* conversion funnel */}
      <g>
        {FUNNEL.map((w, i) => (
          <rect
            key={i}
            x={590 - w / 2}
            y={i * 20 + 2}
            width={w}
            height="14"
            className={`mark grow-x ${i === FUNNEL.length - 1 ? 'fill-accent' : 'fill-cream/25'}`}
            style={{ animationDelay: `${300 + i * 70}ms` }}
          />
        ))}
      </g>

      {/* cohort retention heatmap */}
      <g>
        {Array.from({ length: COHORTS }, (_, r) =>
          Array.from({ length: MONTHS - r }, (_, c) => (
            <rect
              key={`${r}-${c}`}
              x={740 + c * 32.5}
              y={r * 17 + 2}
              width="30"
              height="14"
              className="mark fade-in fill-accent"
              fillOpacity={c === 0 ? 1 : Math.max(0.12, Math.exp(-c / 3.2) * (1 - r * 0.06))}
              style={{ animationDelay: `${500 + (r + c) * 40}ms` }}
            />
          )),
        )}
      </g>
    </svg>
  )
}

export default function Footer() {
  const goTo = useGoTo()
  const { email, linkedin, github, extra } = profile.links
  const elsewhere = [{ label: 'LinkedIn', href: linkedin }, { label: 'GitHub', href: github }, ...extra]

  return (
    <footer className="bg-footer text-cream">
      <div className="wrap pb-8 pt-14">
        {/* trend vs target, conversion funnel, cohort retention: the charts an analyst lives in */}
        <div data-reveal>
          <DashboardStrip />
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <p className="text-3xl font-medium tracking-tight md:text-4xl">{profile.name}</p>
            <p className="mt-2 text-cream/60">{profile.role}</p>
            <a href={`mailto:${email}`} className="u-grow mt-6 inline-block text-lg">
              {email}
            </a>
          </div>
          <nav aria-label="Footer">
            <h2 className="text-[15px] font-normal text-cream/50">On this site</h2>
            <ul className="mt-3 space-y-2">
              {navItems.map((n) => (
                <li key={n.id}>
                  <button onClick={() => goTo(n.id)} className="u-grow">
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="text-[15px] font-normal text-cream/50">Elsewhere</h2>
            <ul className="mt-3 space-y-2">
              {elsewhere.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noreferrer" className="u-grow">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-cream/15 pt-6 text-[15px] text-cream/60">
          <span>
            &copy; {profile.copyrightYear} {profile.name}
          </span>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="u-grow transition-colors hover:text-cream">
            Back to top
          </button>
        </div>
      </div>
    </footer>
  )
}
