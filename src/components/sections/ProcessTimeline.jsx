import Container from "../layout/Container"
import SectionHeading from "../layout/SectionHeading"
import { CLIENT_INDUSTRIES, DELIVERY_STEPS, GROWTH_STACK } from "../../config/brand"

const STEP_ICONS = [
  (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 10h8" />
      <path d="M8 14h5" />
      <path d="M6 20h12a2 2 0 0 0 2-2V8l-4-4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z" />
      <path d="M14 4v4h4" />
    </svg>
  ),
  (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 12 7-7 7 7" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-6h4v6" />
    </svg>
  ),
  (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  ),
  (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2v20" />
      <path d="m5 9 7-7 7 7" />
      <path d="m5 15 7 7 7-7" />
    </svg>
  ),
]

export default function ProcessTimeline() {
  return (
    <section className="relative bg-white py-20">
      <Container>
        <div className="mb-16 text-center">
          <SectionHeading
            align="center"
            eyebrow="How We Work"
            title="Consultative execution for every client"
            description="From hospital owners to restaurants to manufacturers, we use the same trusted model: understand first, solve first, then scale digitally in phases."
          />
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {CLIENT_INDUSTRIES.map((industry) => (
            <span
              key={industry}
              className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-600"
            >
              {industry}
            </span>
          ))}
        </div>

        <div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {DELIVERY_STEPS.map((step, index) => (
            <article key={step.title} className="glass-card p-7">
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-600 shadow-sm">
                {STEP_ICONS[index]}
              </div>
              <p className="mb-4 text-xs font-black uppercase tracking-[0.24em] text-blue-600">Step {index + 1}</p>
              <h3 className="mb-3 text-xl font-bold text-slate-900">{step.title}</h3>
              <p className="font-medium leading-relaxed text-slate-600">{step.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-[2rem] border border-slate-100 bg-white p-8 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.35)]">
          <p className="mb-4 text-center text-xs font-black uppercase tracking-[0.24em] text-blue-600">Phased Expansion</p>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-5">
            {GROWTH_STACK.map((item) => (
              <div key={item} className="rounded-xl bg-slate-50 px-4 py-3 text-center text-sm font-semibold text-slate-700">
                {item}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
