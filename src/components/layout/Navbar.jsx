import { Link, useLocation } from "react-router-dom"
import { BRAND } from "../../config/brand"
import Container from "./Container"

const links = [
  { to: "/", label: "Home" },
  { to: "/how-we-work", label: "How We Work" },
  { to: "/services", label: "Services" },
  { to: "/products", label: "Products" },
  { to: "/contact", label: "Contact" },
]

export default function Navbar() {
  const location = useLocation()

  return (
    <header className="sticky top-0 z-50 glass-nav">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="group flex items-center gap-2 font-bold text-slate-900">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12">
              N
            </span>
            <span className="text-gradient text-xl font-black tracking-tight">{BRAND.name}</span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-bold md:flex" aria-label="Primary">
            {links.map((link) => (
              <Link
                key={link.to}
                className={`relative px-2 py-1 transition-colors hover:text-blue-600 ${
                  location.pathname === link.to ? "text-blue-600" : "text-slate-600"
                }`}
                to={link.to}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-2.5 text-sm font-bold text-white transition-all hover:scale-105 hover:shadow-lg hover:shadow-blue-500/30"
          >
            Get Started
          </Link>
        </div>
      </Container>
    </header>
  )
}
