import Container from "../components/layout/Container"
import ProcessTimeline from "../components/sections/ProcessTimeline"
import CallToAction from "../components/sections/CallToAction"

const JOURNEY_EXAMPLES = [
  {
    industry: "Hospital Owner",
    problem: "Manual patient flow and delayed billing created poor experience and revenue leakage.",
    firstSolution: "We implemented a focused HMS workflow for registration, billing, and department coordination.",
    expansion: "Then we layered WhatsApp reminders, website patient lead capture, and performance marketing.",
  },
  {
    industry: "Restaurant Founder",
    problem: "Walk-ins were inconsistent and repeat customers were not being retained.",
    firstSolution: "We first solved order and billing efficiency using POS and process automation.",
    expansion: "Then we added WhatsApp campaign automation, local digital marketing, and a conversion website.",
  },
  {
    industry: "Generator Manufacturer",
    problem: "Lead tracking and dealer communication were fragmented across teams.",
    firstSolution: "We built a central sales workflow to track inquiries, quotations, and deal status.",
    expansion: "Then we introduced website funnel improvements, app-based field updates, and automated messaging.",
  },
]

export default function HowWeWorkPage() {
  return (
    <div className="page-transition">
      <section className="pt-14">
        <Container className="text-center">
          <span className="animate-fade-in-up mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-5 py-2 text-sm font-bold tracking-wide text-blue-600 shadow-[0_4px_20px_rgba(37,99,235,0.1)]">
            Our Method
          </span>
          <h1 className="animate-fade-in-up delay-100 text-4xl font-black tracking-tight text-slate-900 md:text-6xl">
            How We Work With <span className="text-gradient">Every Client</span>
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-lg font-medium text-slate-600">
            We do not push random services. We first solve your most urgent problem, prove outcomes, and then expand your digital stack in the right sequence.
          </p>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-3">
            {JOURNEY_EXAMPLES.map((example) => (
              <article key={example.industry} className="glass-card p-8">
                <p className="mb-2 text-xs font-black uppercase tracking-[0.2em] text-blue-600">{example.industry}</p>
                <h3 className="mb-5 text-2xl font-black text-slate-900">Real Client Journey</h3>
                <div className="space-y-4 text-sm font-medium leading-relaxed text-slate-600">
                  <p>
                    <span className="font-bold text-slate-900">Problem: </span>
                    {example.problem}
                  </p>
                  <p>
                    <span className="font-bold text-slate-900">Phase 1 Solution: </span>
                    {example.firstSolution}
                  </p>
                  <p>
                    <span className="font-bold text-slate-900">Phase 2 Expansion: </span>
                    {example.expansion}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <ProcessTimeline />
      <CallToAction />
    </div>
  )
}
