"use client"
import {
  Users,
  Video,
  ClipboardCheck,
  MessagesSquare,
  BookOpen,
  CalendarCheck,
  Sparkles,
  MonitorPlay,
} from "lucide-react"

const FEATURES = [
  {
    icon: MonitorPlay,
    title: "Videos of solved cases",
    desc: "Learn through recorded videos where faculty explain case diagnosis and reporting in the DICOM player.",
  },
  {
    icon: Users,
    title: "Global Faculty",
    desc: "Learn from world-leading radiologists bringing Neuro MRI expertise and a global perspective.",
  },
  {
    icon: MessagesSquare,
    title: "Query clearing sessions",
    desc: "Live sessions to address queries and foster connections.",
  },
  {
    icon: ClipboardCheck,
    title: "Report Writing Sessions",
    desc: "Present and solve cases with faculty and get instant feedback.",
  },
  {
    icon: Video,
    title: "Expert Imaging Emulator",
    desc: "DICOM-based online player for accurate reporting and comparisons.",
  },
  { icon: Sparkles, title: "Exclusive Guest Lectures", desc: "Join live special sessions by renowned experts." },
  { icon: CalendarCheck, title: "100% Online", desc: "Designed for busy radiologists without disrupting schedules." },
  { icon: BookOpen, title: "Fellowship buddy", desc: "Dedicated support to track performance and reminders." },
]

export function FellowshipFeatures() {
  return (
    <section id="features" className="py-16 bg-secondary/50">
      <div className="container px-4 md:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-balance">Fellowship Features</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {FEATURES.map((f, i) => (
            <div key={i} className="rounded-lg border bg-card p-5 hover:shadow-sm transition-shadow">
              <div className="mb-3 inline-flex size-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                <f.icon className="size-5" />
              </div>
              <h3 className="font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
