import Container from "../components/layout/Container"
import ProductsGrid from "../components/sections/ProductsGrid"
import Highlights from "../components/sections/Highlights"
import CallToAction from "../components/sections/CallToAction"

function ProductsHero() {
  return (
    <section className="pt-14">
      <Container className="text-center">
        <span className="animate-fade-in-up mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-5 py-2 text-sm font-bold tracking-wide text-blue-600 shadow-[0_4px_20px_rgba(37,99,235,0.1)]">
          Digital Solutions
        </span>
        <h1 className="animate-fade-in-up delay-100 text-4xl font-black tracking-tight text-slate-900 md:text-6xl">
          Ready-to-Deploy <span className="text-gradient">Products</span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg font-medium text-slate-600">
          Deploy proven products and reduce the time between decision and execution.
        </p>
      </Container>
    </section>
  )
}

export default function ProductsPage() {
  return (
    <div className="page-transition">
      <ProductsHero />
      <ProductsGrid />
      <Highlights />
      <CallToAction />
    </div>
  )
}
