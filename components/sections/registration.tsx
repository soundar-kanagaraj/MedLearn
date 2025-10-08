"use client"
import { Button } from "@/components/ui/button"

export function RegistrationSection() {
  return (
    <section id="registration" className="py-16">
      <div className="container px-4 md:px-6">
        <h2 className="text-3xl font-bold tracking-tight">Registration for the Fellowship</h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border bg-card p-6">
            <div className="text-sm text-muted-foreground">Qualified Radiologists</div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-muted-foreground line-through">₹1,00,000</span>
              <span className="text-2xl font-bold">₹80,000</span>
              <span className="text-xs text-accent-foreground bg-accent/20 px-2 py-1 rounded">Save ₹20,000</span>
            </div>
            <Button className="mt-4">Register</Button>
          </div>

          <div className="rounded-lg border bg-card p-6">
            <div className="text-sm text-muted-foreground">Students / Trainees of Radiology</div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-muted-foreground line-through">₹1,20,000</span>
              <span className="text-2xl font-bold">₹90,000</span>
              <span className="text-xs text-accent-foreground bg-accent/20 px-2 py-1 rounded">Save ₹30,000</span>
            </div>
            <Button className="mt-4">Register</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
