import { profile } from '../data/profile.js'
import { education } from '../data/education.js'

// Everything that used to hide in the hover panel, now in plain view.
// [data-pop] items light up as the cursor approaches (hooks/usePop.js).
function Row({ label, children }) {
  return (
    <div className="grid gap-1 border-t border-rule py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
      <dt className="font-medium">{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}

// One poppable item per skill, so a recruiter's cursor picks them out one by one.
function Items({ items }) {
  return (
    <ul className="-mx-2 -my-0.5 flex flex-wrap gap-x-1 gap-y-1">
      {items.map((i) => (
        <li key={i} data-pop="chip" className="pop-text px-2 py-0.5">
          {i}
        </li>
      ))}
    </ul>
  )
}

export default function About() {
  const p = profile.panel
  return (
    <section id="background" className="section">
      <h2 className="section-title" data-reveal>
        <span className="h-mark">Background</span>
      </h2>

      <div className="mt-8 grid gap-10 md:grid-cols-[15rem_1fr] md:gap-14" data-reveal>
        <img src={profile.image} alt={`Portrait of ${profile.name}`} className="aspect-[4/5] w-48 rounded object-cover md:w-full" />
        <div>
          <p className="prose-serif">{p.about}</p>

          <dl className="mt-8 border-b border-rule">
            <Row label="Focus areas">
              <ul className="-mx-2 -my-0.5 space-y-1">
                {p.expertise.map((e) => (
                  <li key={e} data-pop className="pop-text px-2 py-0.5">
                    {e}
                  </li>
                ))}
              </ul>
            </Row>
            <Row label="Technical skills">
              <Items items={p.technicalSkills} />
            </Row>
            <Row label="Business skills">
              <Items items={p.businessSkills} />
            </Row>
            <Row label="Interests">
              <Items items={p.interests} />
            </Row>
          </dl>

          <h3 className="mt-12 text-2xl">Education</h3>
          <ol className="mt-4 border-b border-rule">
            {education.map((e) => (
              <li key={e.id} className="border-t border-rule py-3">
                <div data-pop className="-mx-3 grid gap-1 px-3 py-2 sm:grid-cols-[13rem_1fr] sm:gap-6">
                  <span className="pop-text">{e.period}</span>
                  <div>
                    <p className="pop-title inline font-medium">{e.degree}</p>
                    <p className="pop-text">{e.institution}</p>
                    {e.achievements?.length > 0 && (
                      <ul className="pop-text mt-2 list-disc pl-5">
                        {e.achievements.map((a) => (
                          <li key={a}>{a}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
