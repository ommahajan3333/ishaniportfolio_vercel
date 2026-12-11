// Isotype-style pictograms: flat silhouettes, one meaning per colour.
// Ink = people and things, amber = the signal and the action.
// Colours are Tailwind classes backed by theme variables, so they follow light / dark mode
// and stay overridable by the CSS hover rules in globals.css.
// Pass `image` on a project to use a real thumbnail instead.

export const C = { ink: 'fill-ink', accent: 'fill-accent', rule: 'fill-rule', paper: 'fill-paper' }

// One person, drawn in a 20 x 40 box. Pass fill={null} to let CSS colour it entirely.
export function Person({ x = 0, y = 0, s = 1, fill = C.ink, className = '' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} className={`${fill ?? ''} ${className}`.trim() || undefined}>
      <circle cx="10" cy="5.5" r="4.5" />
      <path d="M4 11.5h12a2 2 0 0 1 2 2v11h-3v14h-4.4v-11h-1.2v11H5v-14H2v-11a2 2 0 0 1 2-2z" />
    </g>
  )
}

function Doc({ x, y, w, h, fill = C.ink, lines = 3, className }) {
  const f = Math.min(w, h) * 0.26
  // inner group carries the CSS hover transform, so it does not replace the position transform
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={className}>
        <path d={`M0 0H${w - f}L${w} ${f}V${h}H0Z`} className={fill} />
        <path d={`M${w - f} 0V${f}H${w}`} className={C.paper} opacity="0.35" />
        {Array.from({ length: lines }, (_, i) => (
          <rect key={i} x={w * 0.16} y={h * 0.3 + i * h * 0.15} width={w * (i % 2 ? 0.5 : 0.68)} height={Math.max(3, h * 0.05)} className={C.paper} opacity="0.55" />
        ))}
      </g>
    </g>
  )
}

function Arrow({ x, y, len = 60 }) {
  return (
    <g transform={`translate(${x} ${y})`} className={C.accent}>
      <g className="pg-arrow">
        <rect x="0" y="-4" width={len - 18} height="8" />
        <path d={`M${len - 20} -13L${len} 0L${len - 20} 13Z`} />
      </g>
    </g>
  )
}

const scenes = {
  // attrition model: a workforce, a few flagged
  model: ({ interactive }) => {
    const flagged = new Set([4, 15, 21, 32])
    return Array.from({ length: 36 }, (_, i) =>
      flagged.has(i) ? (
        <Person key={i} x={48 + (i % 12) * 26} y={46 + Math.floor(i / 12) * 46} s={0.9} fill={interactive ? C.ink : C.accent} className="pg-flag" />
      ) : (
        <Person key={i} x={48 + (i % 12) * 26} y={46 + Math.floor(i / 12) * 46} s={0.9} fill={C.ink} />
      ),
    )
  },
  // ATS automation: documents in, routed into rows
  files: () => (
    <>
      <Doc x={56} y={52} w={62} h={80} fill={C.ink} />
      <Doc x={72} y={68} w={62} h={80} fill={C.ink} />
      <Doc x={88} y={84} w={62} h={80} fill={C.accent} />
      <Arrow x={170} y={124} len={62} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={252} y={56 + i * 30} width={92} height={20} fill="none" className="stroke-ink" strokeWidth="2" />
          <rect x={256} y={60 + i * 30} width={i === 3 ? 30 : 56} height={12} className={`${C.accent} pg-bar`} style={{ animationDelay: `${i * 90}ms` }} />
        </g>
      ))}
    </>
  ),
  // leadership dashboard: an Isotype bar chart, one figure per unit
  dashboard: ({ interactive }) =>
    [9, 6, 11, 4].map((n, row) => (
      <g key={row}>
        <rect x={54} y={52 + row * 40} width={64} height={8} className={C.rule} />
        {Array.from({ length: n }, (_, i) => (
          <Person key={i} x={132 + i * 19} y={40 + row * 40} s={0.72} fill={row === 3 && !interactive ? C.accent : C.ink} className={row === 3 ? 'pg-flag' : undefined} />
        ))}
      </g>
    )),
  // criminal record automation: a person checked against a record
  shield: () => (
    <>
      <Person x={84} y={46} s={3.2} fill={C.ink} />
      <Arrow x={168} y={110} len={64} />
      <Doc x={252} y={50} w={96} h={124} fill={C.accent} lines={2} />
      <path d="M272 128l16 16 36-38" fill="none" strokeWidth="9" strokeLinecap="square" className="pg-check stroke-paper" />
    </>
  ),
  // PDF compression: big file in, small file out
  compress: () => (
    <>
      <Doc x={70} y={40} w={104} h={140} fill={C.ink} lines={4} className="pg-shrink" />
      <Arrow x={196} y={110} len={60} />
      <Doc x={282} y={78} w={52} h={70} fill={C.accent} lines={2} />
    </>
  ),
}

// `interactive`: the signal (amber) only appears while the surrounding `.group` is hovered.
export default function ProjectVisual({ type, image, title, interactive = false }) {
  if (image) return <img src={image} alt="" className="h-full w-full object-cover" />
  const Scene = scenes[type] || scenes.files
  return (
    <svg viewBox="0 0 400 220" className="h-full w-full" role="img" aria-label={`Pictogram for ${title}`} preserveAspectRatio="xMidYMid meet">
      <Scene interactive={interactive} />
    </svg>
  )
}
