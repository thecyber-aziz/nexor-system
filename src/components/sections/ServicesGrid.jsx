import Container from "../layout/Container"
import SectionHeading from "../layout/SectionHeading"
import { SERVICES } from "../../config/brand"

export default function ServicesGrid() {
  return (
    <section className="relative bg-white py-20" id="services">
      <Container>
        <div className="mb-16 text-center">
          <SectionHeading
            align="center"
            eyebrow="Capabilities"
            title="Services built for business outcomes"
            description="From mobile products to enterprise-grade automation, our services are engineered for measurable performance."
          />
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((svc) => (
            <article key={svc.title} className="glass-card group p-8">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50 text-sm font-black tracking-wide text-blue-600 shadow-sm transition-transform group-hover:scale-110 group-hover:shadow-blue-200/50 group-hover:shadow-lg">
                {svc.icon}
              </div>
              <h3 className="mb-3 text-xl font-bold text-slate-900">{svc.title}</h3>
              <p className="font-medium leading-relaxed text-slate-600">{svc.desc}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
