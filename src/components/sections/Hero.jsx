import { Link } from "react-router-dom"
import Container from "../layout/Container"

export default function Hero() {
  return (
    <section className="relative flex min-h-[88vh] items-center justify-center overflow-hidden bg-slate-50 pb-12 pt-24">
      <div className="absolute left-1/4 top-0 h-[500px] w-[500px] animate-blob rounded-full bg-blue-300 opacity-40 blur-[120px]" />
      <div className="animation-delay-2000 absolute right-1/4 top-1/2 h-[600px] w-[600px] animate-blob rounded-full bg-purple-300 opacity-40 blur-[120px]" />

      <Container className="relative z-10 flex w-full flex-col items-center">
        <div className="animate-fade-in-up max-w-4xl space-y-8 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-5 py-2 text-sm font-bold tracking-wide text-blue-600 shadow-[0_4px_20px_rgba(37,99,235,0.1)]">
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-blue-500" />
            </span>
            Nexor Systems 3.0 is Live
          </div>

          <h1 className="text-5xl font-black tracking-tighter text-slate-900 sm:text-7xl lg:text-8xl">
            Build systems that
            <br className="hidden sm:block" />
            <span className="text-gradient">drive actual revenue.</span>
          </h1>

          <p className="mx-auto max-w-2xl text-lg font-medium leading-relaxed text-slate-600 sm:text-xl">
            Custom apps, advanced software, and high-conversion websites that solve real business problems.
          </p>

          <div className="flex flex-col items-center justify-center gap-5 pt-4 sm:flex-row">
            <Link
              to="/contact"
              className="relative flex items-center justify-center rounded-full bg-blue-600 px-8 py-4 text-lg font-bold text-white shadow-xl shadow-blue-600/30 transition-all hover:scale-105 hover:bg-blue-700"
            >
              Book a Consultation
            </Link>
            <Link to="/services" className="group inline-flex items-center justify-center px-8 py-4 font-bold text-slate-600 transition-colors hover:text-blue-600">
              Explore Services
              <span aria-hidden="true" className="ml-2 opacity-50 transition-all group-hover:translate-x-1 group-hover:opacity-100">
                {"->"}
              </span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  )
}
