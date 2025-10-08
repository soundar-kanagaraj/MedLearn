"use client"
type Track = { title: string; bullets: string[]; date: string }

const TRACKS: Track[] = [
  {
    title: "Track 1: Recorded Lecture",
    bullets: [
      "Get recorded lectures",
      "Take self-evaluation tests after every module",
      "Learn from the study material given on the Hub",
      "Engage with faculty on Forums",
    ],
    date: "xx Date 2026*",
  },
  {
    title: "Track 2: DICOM Case",
    bullets: [
      "Get 150+ cases in the curriculum",
      "Solve complex Neuro MRI cases",
      "Compare your report with faculty-generated findings",
      "Get a recorded video of the faculty solving the case",
    ],
    date: "xx Date 2026*",
  },
  {
    title: "Track 3: Live Class",
    bullets: [
      "Attend live classes",
      "Ask queries / doubts",
      "Participate in case reading sessions",
      "Get real-time feedback & evaluation",
    ],
    date: "xx Date 2026*",
  },
]

export function TracksSchedule() {
  return (
    <section id="tracks" className="py-16">
      <div className="container px-4 md:px-6">
        <h2 className="text-3xl font-bold tracking-tight">Fellowship Tracks & Schedule</h2>
        <p className="mt-2 text-muted-foreground">
          The fellowship is divided into three tracks to learn fundamentals, engage with faculty, and practice at your
          convenience.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {TRACKS.map((t) => (
            <div key={t.title} className="rounded-lg border bg-card p-6">
              <h3 className="font-semibold">{t.title}</h3>
              <ul className="mt-3 list-disc pl-5 text-sm text-muted-foreground space-y-1">
                {t.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <div className="mt-4 text-sm">
                <span className="font-medium">Date: </span>
                {t.date}
              </div>
              <div className="mt-2 text-xs text-muted-foreground">*Note: Dates are tentative</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
