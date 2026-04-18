export default function SectionHeading({ eyebrow, title, description, align = "left" }) {
  const alignClass = align === "center" ? "mx-auto text-center" : "text-left"

  return (
    <div className={`max-w-3xl ${alignClass}`}>
      {eyebrow ? (
        <p className="mb-4 text-sm font-bold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="my-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">{title}</h2>
      {description ? <p className="mt-6 text-lg leading-8 text-slate-600 font-medium">{description}</p> : null}
    </div>
  )
}
