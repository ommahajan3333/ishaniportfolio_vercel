import { values, valueIntro, manifesto } from '../data/values.js'

// A small neural network drawn tone-on-tone: layers of nodes, every connection faint,
// and a few paths lit in yellow with signals running through them (ML + automation).
const LAYERS = [4, 6, 6, 5, 2]
const X = (l) => 70 + l * 120
const Y = (l, i) => 200 + (i - (LAYERS[l] - 1) / 2) * 62
// node index per layer for each lit path
const PATHS = [
  [0, 1, 2, 1, 0],
  [2, 4, 3, 2, 1],
  [3, 3, 5, 4, 1],
]

function ModelTexture() {
  const lit = new Set(PATHS.flatMap((p) => p.map((n, l) => `${l}-${n}`)))
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 620 400"
      preserveAspectRatio="xMaxYMid slice"
      className="absolute inset-y-0 right-0 h-full w-full opacity-35 md:w-[48%] md:opacity-100"
      style={{ maskImage: 'linear-gradient(to left, #000 45%, transparent)', WebkitMaskImage: 'linear-gradient(to left, #000 45%, transparent)' }}
    >
      {/* every connection, faint */}
      <g className="stroke-on-accent/15" strokeWidth="1">
        {LAYERS.slice(1).map((n, l) =>
          Array.from({ length: LAYERS[l] }, (_, a) =>
            Array.from({ length: n }, (_, b) => <line key={`${l}-${a}-${b}`} x1={X(l)} y1={Y(l, a)} x2={X(l + 1)} y2={Y(l + 1, b)} />),
          ),
        )}
      </g>
      {/* lit paths, with a signal travelling along each */}
      {PATHS.map((p, k) => {
        const d = p.map((n, l) => `${l ? 'L' : 'M'}${X(l)} ${Y(l, n)}`).join(' ')
        return (
          <g key={k} fill="none" strokeLinecap="round">
            <path d={d} className="stroke-second/60" strokeWidth="2" />
            <path d={d} pathLength="100" className="signal stroke-cream" strokeWidth="3.5" style={{ animationDelay: `${k * 1.1}s` }} />
          </g>
        )
      })}
      {/* nodes */}
      {LAYERS.map((n, l) =>
        Array.from({ length: n }, (_, i) => (
          <circle key={`${l}-${i}`} cx={X(l)} cy={Y(l, i)} r={lit.has(`${l}-${i}`) ? 9 : 7} className={lit.has(`${l}-${i}`) ? 'fill-second' : 'fill-on-accent/15'} />
        )),
      )}
    </svg>
  )
}

// shortcut: still renders all six values and the manifesto; the content pass will cut these down.
export default function ValueProposition() {
  return (
    <section id="value" className="section">
      <div data-reveal>
        <h2 className="section-title">
          <span className="h-mark">How I work</span>
        </h2>
        <p className="prose-serif mt-5">{valueIntro}</p>
      </div>

      <ul className="mt-8 grid gap-x-14 gap-y-6 md:grid-cols-2">
        {values.map((v, i) => (
          // reveal on the outer element, pop on the inner one: both use transform
          <li key={v.id} className="border-t border-rule pt-3" data-reveal style={{ transitionDelay: `${(i % 2) * 90}ms` }}>
            <div data-pop className="-mx-3 px-3 py-2">
              <h3 className="pop-title inline text-xl font-medium">{v.title}</h3>
              <p className="pop-text mt-2 max-w-[52ch]">{v.text}</p>
            </div>
          </li>
        ))}
      </ul>

      {/* the page's one block of colour: amber, with a tone-on-tone neural network fading in from the right */}
      <figure className="grain relative mt-14 overflow-hidden bg-accent px-6 py-10 text-on-accent sm:px-10 md:px-14 md:py-14" data-reveal>
        <ModelTexture />
        <div className="relative">
          <blockquote className="max-w-[30ch] font-serif text-[clamp(1.5rem,3vw,2.2rem)] leading-snug">{manifesto.quote}</blockquote>
          <figcaption className="mt-6 max-w-[62ch] text-on-accent/80">{manifesto.body}</figcaption>
        </div>
      </figure>
    </section>
  )
}
