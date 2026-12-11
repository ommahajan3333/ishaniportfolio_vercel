import { profile } from '../data/profile.js'
import PlaceholderFlag from './PlaceholderFlag.jsx'

const clean = (u) => u.replace(/^(https?:\/\/(www\.)?|mailto:|tel:)/, '')

export default function ContactSection() {
  const { email, phone, linkedin, github, extra } = profile.links
  const rows = [
    { label: 'Email', href: `mailto:${email}` },
    { label: 'Phone', href: `tel:${phone}` },
    { label: 'LinkedIn', href: linkedin },
    { label: 'GitHub', href: github },
    ...extra,
  ]

  return (
    <section id="connect" className="section">
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
        <div data-reveal>
          <h2 className="section-title">
            <span className="h-mark">Get in touch</span>
          </h2>
          <p className="mt-5 max-w-[48ch] text-graphite">
            If you have a problem that deserves a careful analysis and a working solution, or you are hiring for a role where that matters, I would like to hear about it.
          </p>
          <a href={`mailto:${email}`} className="btn mt-7">
            Email me
          </a>
        </div>
        <dl className="self-end border-b border-rule" data-reveal style={{ transitionDelay: '120ms' }}>
          {rows.map((r) => (
            <div key={r.label} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 border-t border-rule py-4">
              <dt className="font-medium">{r.label}</dt>
              <dd className="min-w-0 truncate">
                <a href={r.href} className="link" {...(r.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
                  {clean(r.href)}
                </a>
                <PlaceholderFlag value={r.href} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
