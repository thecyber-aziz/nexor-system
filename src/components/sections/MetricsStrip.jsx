import Container from "../layout/Container"
import { TRUST_NUMBERS } from "../../config/brand"

export default function MetricsStrip() {
  return (
    <section className="relative -mt-8 pb-8 sm:-mt-12">
      <Container>
        <div className="grid gap-4 rounded-[2rem] border border-slate-100 bg-white p-6 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.35)] md:grid-cols-4 md:p-8">
          {TRUST_NUMBERS.map((metric) => (
            <article key={metric.label} className="rounded-2xl bg-slate-50 p-5 text-center">
              <p className="text-3xl font-black tracking-tight text-slate-900">{metric.value}</p>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-slate-500">{metric.label}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
