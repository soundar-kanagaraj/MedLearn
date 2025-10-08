"use client"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

type Faculty = {
  name: string
  title: string
  country: string
}

const FACULTY: Faculty[] = [
  { name: "Dr. Aisha Rahman", title: "Radiologist", country: "United Arab Emirates" },
  { name: "Dr. Jonathan Clarke", title: "Neuroradiologist", country: "United Kingdom" },
  { name: "Dr. Meera Iyer", title: "Diagnostic Radiologist", country: "India" },
  { name: "Dr. Carlos Mendes", title: "Consultant Radiologist", country: "Portugal" },
  { name: "Dr. Sofia Lundgren", title: "MRI Specialist", country: "Sweden" },
  { name: "Dr. Ahmed El-Sayed", title: "Neuroimaging Consultant", country: "Egypt" },
  { name: "Dr. Lisa Chen", title: "Head of Radiology", country: "Singapore" },
  { name: "Dr. Tomáš Novák", title: "MRI Research Specialist", country: "Czech Republic" },
  { name: "Dr. Priyanka Deshmukh", title: "Senior Radiology Lecturer", country: "India" },
  { name: "Dr. Matteo Rossi", title: "Interventional Neuroradiologist", country: "Italy" },
  { name: "Dr. David Nguyen", title: "Neuroimaging Consultant", country: "Australia" },
  { name: "Dr. Helena García", title: "Consultant Neuroradiologist", country: "Spain" },
]

export function FacultySection() {
  return (
    <section id="faculty" className="py-16">
      <div className="container px-4 md:px-6">
        <h2 className="text-3xl font-bold tracking-tight">Expert Faculty</h2>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {FACULTY.map((f) => (
            <div key={f.name} className="rounded-lg border bg-card p-5">
              <div className="flex items-center gap-4">
                <Avatar className="size-12">
                  <AvatarFallback>
                    {f.name
                      .split(" ")
                      .map((s) => s[0])
                      .slice(0, 2)
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium">{f.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {f.title} – {f.country}
                  </div>
                </div>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="mt-4 bg-transparent">
                    Know More
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{f.name}</DialogTitle>
                    <DialogDescription>
                      {f.title} – {f.country}
                    </DialogDescription>
                  </DialogHeader>
                  <p className="text-sm text-muted-foreground">Detailed profile coming soon.</p>
                </DialogContent>
              </Dialog>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
