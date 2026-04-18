import { BRAND } from "../../config/brand"
import Container from "../layout/Container"
import SectionHeading from "../layout/SectionHeading"

export default function ContactSection() {
  return (
    <section className="relative bg-white py-20" id="contact">
      <Container className="relative z-10">
        <div className="flex flex-col gap-12 text-center">
          <SectionHeading align="center" title="Let us build your next system" description="We will map the fastest route from idea to measurable ROI." />
          <div className="mx-auto grid w-full max-w-5xl gap-8 lg:grid-cols-3">
            <article className="glass-card group flex flex-col items-center p-10">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 text-blue-600 shadow-sm transition-transform group-hover:scale-110">
                PH
              </div>
              <p className="mb-2 text-sm font-bold uppercase tracking-widest text-slate-500">Phone</p>
              <p className="text-xl font-bold text-slate-900">{BRAND.phoneDisplay}</p>
              <a
                className="mt-8 rounded-full border border-slate-200 px-6 py-2 text-sm font-semibold transition-colors hover:border-blue-600 hover:text-blue-600"
                href={BRAND.phoneHref}
              >
                Call now
              </a>
            </article>

            <article className="glass-card group relative -translate-y-2 flex flex-col items-center border-blue-100 p-10 shadow-xl shadow-blue-500/10">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-500/30 transition-transform group-hover:scale-110">
                EM
              </div>
              <p className="mb-2 text-sm font-bold uppercase tracking-widest text-slate-500">Email</p>
              <p className="text-lg font-bold text-slate-900">{BRAND.email}</p>
              <a className="mt-8 rounded-full bg-slate-900 px-6 py-2 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-blue-600" href={BRAND.emailHref}>
                Send email
              </a>
            </article>

            <article className="glass-card group flex flex-col items-center p-10">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 text-blue-600 shadow-sm transition-transform group-hover:scale-110">
                LO
              </div>
              <p className="mb-2 text-sm font-bold uppercase tracking-widest text-slate-500">Location</p>
              <p className="text-xl font-bold text-slate-900">{BRAND.location}</p>
              <a
                className="mt-8 rounded-full border border-slate-200 px-6 py-2 text-sm font-semibold transition-colors hover:border-blue-600 hover:text-blue-600"
                href={BRAND.mapsHref}
                target="_blank"
                rel="noreferrer"
              >
                Open in Maps
              </a>
            </article>
          </div>

          <div className="mt-6 flex justify-center">
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-[20px] bg-green-500 px-10 py-5 text-lg font-bold text-white shadow-xl shadow-green-500/30 transition-transform hover:scale-105 hover:bg-green-600"
            >
              Start Chat on WhatsApp
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}
