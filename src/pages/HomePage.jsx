import Hero from "../components/sections/Hero"
import MetricsStrip from "../components/sections/MetricsStrip"
import Highlights from "../components/sections/Highlights"
import ServicesGrid from "../components/sections/ServicesGrid"
import ProductsGrid from "../components/sections/ProductsGrid"
import ProcessTimeline from "../components/sections/ProcessTimeline"
import CallToAction from "../components/sections/CallToAction"

export default function HomePage() {
  return (
    <div className="page-transition">
      <Hero />
      <MetricsStrip />
      <Highlights />
      <ServicesGrid />
      <ProductsGrid />
      <ProcessTimeline />
      <CallToAction />
    </div>
  )
}
