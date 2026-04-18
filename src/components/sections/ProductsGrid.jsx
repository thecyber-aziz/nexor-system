import Container from "../layout/Container"
import SectionHeading from "../layout/SectionHeading"
import { PRODUCTS } from "../../config/brand"

export default function ProductsGrid() {
  return (
    <section className="relative bg-slate-50 py-20" id="products">
      <div className="absolute right-0 top-0 -mr-40 -mt-20 h-96 w-96 rounded-full bg-blue-100 opacity-60 blur-[100px]" />
      <Container className="relative z-10">
        <div className="mb-16 text-center">
          <SectionHeading
            align="center"
            eyebrow="Product Suite"
            title="Ready-to-deploy systems"
            description="Launch our software products quickly and standardize your core operations with less implementation overhead."
          />
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {PRODUCTS.map((prod) => (
            <article key={prod.title} className="glass-card group flex flex-col gap-6 p-8 md:flex-row md:items-start">
              <div className="inline-flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl border border-slate-100 bg-white text-xs font-black uppercase tracking-[0.2em] text-slate-700 shadow-md">
                {prod.stage.split(" ")[0]}
              </div>
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">{prod.stage}</p>
                <h3 className="mb-3 text-2xl font-black text-slate-900">{prod.title}</h3>
                <p className="text-base font-medium leading-relaxed text-slate-600">{prod.desc}</p>
                <button className="mt-5 flex items-center gap-2 font-bold text-blue-600 transition-transform group-hover:translate-x-1 hover:text-blue-700">
                  View Product <span>{"->"}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
