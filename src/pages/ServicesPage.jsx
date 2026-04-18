import Container from "../components/layout/Container"
import ServicesGrid from "../components/sections/ServicesGrid"
import ProcessTimeline from "../components/sections/ProcessTimeline"
import CallToAction from "../components/sections/CallToAction"

function ServicesHero() {
  return (
    <section className="pt-14">
      <Container className="text-center">
        <span className="animate-fade-in-up mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-5 py-2 text-sm font-bold tracking-wide text-blue-600 shadow-[0_4px_20px_rgba(37,99,235,0.1)]">
          What We Do
        </span>
        <h1 className="animate-fade-in-up delay-100 text-4xl font-black tracking-tight text-slate-900 md:text-6xl">
          Premium Tech <span className="text-gradient">Services</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg font-medium text-slate-600">
          We partner with teams that need reliable software delivery and clear business outcomes.
        </p>
      </Container>
    </section>
  )
}

export default function ServicesPage() {
  return (
    <div className="page-transition">
      <ServicesHero />
      <ServicesGrid />
      <ProcessTimeline />
      <CallToAction />
    </div>
  )
}
