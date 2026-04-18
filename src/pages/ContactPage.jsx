import Container from "../components/layout/Container"
import ContactSection from "../components/sections/ContactSection"
import ProcessTimeline from "../components/sections/ProcessTimeline"

function ContactHero() {
  return (
    <section className="pt-14">
      <Container className="text-center">
        <span className="animate-fade-in-up mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-5 py-2 text-sm font-bold tracking-wide text-blue-600 shadow-[0_4px_20px_rgba(37,99,235,0.1)]">
          Contact Team
        </span>
        <h1 className="animate-fade-in-up delay-100 text-4xl font-black tracking-tight text-slate-900 md:text-6xl">
          Discuss Your <span className="text-gradient">Next Build</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg font-medium text-slate-600">
          Tell us your goals and we will propose the fastest architecture to reach them.
        </p>
      </Container>
    </section>
  )
}

export default function ContactPage() {
  return (
    <div className="page-transition">
      <ContactHero />
      <ContactSection />
      <ProcessTimeline />
    </div>
  )
}
