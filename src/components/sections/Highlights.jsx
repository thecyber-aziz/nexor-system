import Container from "../layout/Container"
import SectionHeading from "../layout/SectionHeading"
import { HIGHLIGHTS } from "../../config/brand"

export default function Highlights() {
  return (
    <section className="relative bg-white py-20">
      <Container>
        <div className="mb-14 text-center">
          <SectionHeading
            align="center"
            eyebrow="Why Nexor"
            title="Not just software. A growth engine."
            description="We design each project to improve velocity, reduce manual work, and increase conversion quality."
          />
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {HIGHLIGHTS.map((item, index) => (
            <article key={item.title} className="glass-card group p-8">
              <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-sm font-black text-white">
                0{index + 1}
              </div>
              <h3 className="mb-3 text-xl font-bold text-slate-900">{item.title}</h3>
              <p className="font-medium leading-relaxed text-slate-600">{item.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
