import { Link } from "react-router-dom"
import Container from "../layout/Container"

export default function CallToAction() {
  return (
    <section className="relative my-10 overflow-hidden rounded-[3rem] bg-slate-900 py-24 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] mx-4 sm:mx-6 lg:mx-8">
      <div className="absolute inset-0 h-full w-full">
        <div className="absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 animate-blob rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 opacity-40 blur-[100px]" />
      </div>
      <Container className="relative z-10 text-center">
        <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">Ready to Transform Your Business?</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
          Build your next product with a team that combines design depth, technical rigor, and business-first execution.
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <Link
            to="/contact"
            className="rounded-full bg-white px-8 py-4 font-bold text-slate-900 shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-transform hover:scale-105"
          >
            Get a Free Quote
          </Link>
        </div>
      </Container>
    </section>
  )
}
