import { useEffect, useState } from 'react'
import { Play, RotateCcw } from 'lucide-react'

const stageLabel = {
  input: 'Input',
  processing: 'Processing',
  logic: 'Decision logic',
  implementation: 'Implementation',
  output: 'Output',
}

// Step-by-step lifecycle. Click a step, or press "Play walkthrough".
// Steps come from project.workflow, so this component never needs editing.
export default function WorkflowDiagram({ steps }) {
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!playing) return undefined
    const id = setInterval(() => {
      setActive((a) => {
        if (a >= steps.length - 1) {
          setPlaying(false)
          return a
        }
        return a + 1
      })
    }, 2200)
    return () => clearInterval(id)
  }, [playing, steps.length])

  const current = steps[active]
  const progress = (active / (steps.length - 1)) * 80

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-graphite">Select a step to see what happens at that stage.</p>
        <button
          onClick={() => {
            setActive(0)
            setPlaying(true)
          }}
          className="btn-line !px-4 !py-2"
        >
          {playing ? <RotateCcw size={15} /> : <Play size={15} />}
          {playing ? 'Restart' : 'Play walkthrough'}
        </button>
      </div>

      <ol className="relative grid gap-2 md:grid-cols-5 md:gap-4">
        {/* connector: grey track, amber up to the current step (desktop only) */}
        <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-5 hidden h-0.5 bg-rule md:block" />
        <div aria-hidden="true" className="absolute left-[10%] top-5 hidden h-0.5 bg-accent transition-[width] duration-500 md:block" style={{ width: `${progress}%` }} />

        {steps.map((s, i) => {
          const isActive = i === active
          const reached = i <= active
          return (
            <li key={s.title} className="relative">
              <button
                onClick={() => {
                  setPlaying(false)
                  setActive(i)
                }}
                aria-pressed={isActive}
                className="flex w-full items-start gap-4 py-2 text-left md:flex-col md:items-center md:gap-3 md:text-center"
              >
                <span
                  className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 font-medium transition-colors ${
                    isActive ? 'border-accent bg-accent text-on-accent' : reached ? 'border-accent bg-paper text-accent-ink' : 'border-rule bg-paper text-graphite'
                  }`}
                >
                  {i + 1}
                </span>
                <span>
                  <span className="block text-[15px] text-graphite">{stageLabel[s.stage] || s.stage}</span>
                  <span className={`mt-0.5 block font-medium leading-snug ${isActive ? 'text-ink' : 'text-ink/70'}`}>{s.title}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ol>

      <div className="mt-8 min-h-[7rem] border-l-2 border-accent pl-6" aria-live="polite">
        <h4 className="text-xl">
          {active + 1}. {current.title}
        </h4>
        <p className="mt-2 max-w-[66ch] text-graphite">{current.detail}</p>
      </div>
    </div>
  )
}
