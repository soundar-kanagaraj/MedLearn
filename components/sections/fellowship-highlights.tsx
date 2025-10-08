"use client"
const H = ["150+ Hours of Learning", "150+ Real-life Cases", "6 Neuro MRI Modules", "20+ Expert Faculty"]

export function FellowshipHighlights() {
  return (
    <section id="highlights" className="py-12">
      <div className="container px-4 md:px-6">
        <h2 className="text-3xl font-bold tracking-tight">Fellowship Highlights</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {H.map((item) => (
            <li key={item} className="rounded-md border bg-card p-4">
              <span className="font-medium">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
