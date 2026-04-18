import { Link } from "react-router-dom"
import { BRAND, SERVICES } from "../../config/brand"
import Container from "./Container"

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-slate-200 bg-white pb-10 pt-20 text-slate-500">
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[300px] w-[800px] -translate-x-1/2 rounded-t-full bg-gradient-to-t from-blue-100 via-transparent to-transparent opacity-60" />

      <Container className="relative z-10">
        <div className="mb-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link to="/" className="group mb-6 inline-flex items-center gap-2 text-2xl font-black text-slate-900">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/30 transition-transform group-hover:rotate-12 group-hover:scale-110">
                N
              </span>
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 bg-clip-text tracking-tight text-transparent">
                {BRAND.name}
              </span>
            </Link>
            <p className="mb-6 max-w-sm font-medium leading-relaxed text-slate-600">
              {BRAND.tagline} We build premium tech solutions for modern businesses.
            </p>
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-green-500 px-5 py-2.5 text-sm font-bold text-white transition-all hover:scale-105 hover:bg-green-600"
            >
              Chat on WhatsApp
            </a>
          </div>

          <div>
            <h4 className="mb-6 text-lg font-bold tracking-wide text-slate-900">Quick Links</h4>
            <ul className="space-y-4 font-medium text-slate-500">
              <li>
                <Link to="/" className="inline-block transition-all duration-300 hover:translate-x-1 hover:text-blue-600">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/how-we-work" className="inline-block transition-all duration-300 hover:translate-x-1 hover:text-blue-600">
                  How We Work
                </Link>
              </li>
              <li>
                <Link to="/services" className="inline-block transition-all duration-300 hover:translate-x-1 hover:text-blue-600">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/products" className="inline-block transition-all duration-300 hover:translate-x-1 hover:text-blue-600">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/contact" className="inline-block transition-all duration-300 hover:translate-x-1 hover:text-blue-600">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-lg font-bold tracking-wide text-slate-900">Core Services</h4>
            <ul className="space-y-4 font-medium text-slate-500">
              {SERVICES.map((item) => (
                <li key={item.title} className="inline-block transition-colors hover:text-blue-600">
                  {item.title}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-lg font-bold tracking-wide text-slate-900">Contact</h4>
            <ul className="space-y-4 font-medium text-slate-500">
              <li>
                <a href={BRAND.phoneHref} className="transition-colors hover:text-blue-600">
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={BRAND.emailHref} className="transition-colors hover:text-blue-600">
                  {BRAND.email}
                </a>
              </li>
              <li>{BRAND.location}</li>
              <li>
                <a href={BRAND.mapsHref} target="_blank" rel="noreferrer" className="transition-colors hover:text-blue-600">
                  Open in Maps
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 text-sm font-bold md:flex-row">
          <p className="text-slate-500">Copyright {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p className="text-slate-400">Built for speed, clarity, and growth.</p>
        </div>
      </Container>
    </footer>
  )
}
