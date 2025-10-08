"use client"
export function CommunitySection() {
  return (
    <section id="community" className="py-16 bg-secondary/50">
      <div className="container px-4 md:px-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border bg-card p-6">
          <h3 className="text-xl font-semibold">Hub</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            The Hub is your central learning library, filled with expert-curated PDFs, videos, reference links, and
            visual materials designed to enhance your learning experience.
          </p>
        </div>
        <div className="rounded-lg border bg-card p-6">
          <h3 className="text-xl font-semibold">Forum</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Connect directly with mentors and peers, ask questions, upvote valuable responses, and receive timely expert
            insights and guidance.
          </p>
        </div>
      </div>
    </section>
  )
}
