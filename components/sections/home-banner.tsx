"use client"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function HomeBanner() {
  return (
    <section id="home" className="py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-sm uppercase tracking-wide text-muted-foreground">MedLearn Neuro MRI Fellowship</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl text-balance">
            Sharpen your Neuro MRI Diagnostic Precision
          </h1>
          <ul className="mt-4 text-muted-foreground space-y-2 inline-block text-left mx-auto">
            <li>• Master Neuro MRI with Expert Faculty</li>
            <li>• Report Neuro Diagnosis with Confidence</li>
          </ul>

          <div className="mt-6 grid gap-3 sm:flex sm:items-center sm:justify-center justify-center">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <Link href="#registration">Registrations are now open</Link>
            </Button>
            <span className="text-sm text-muted-foreground">Avail the Early Bird Offer</span>
            <Button asChild variant="outline" size="lg">
              <Link href="#brochure">Download Brochure</Link>
            </Button>
          </div>

          <div className="mt-6 text-sm text-muted-foreground">
            Batch starting from <span className="font-semibold text-foreground">1st March 2026</span>
          </div>
        </div>
      </div>
    </section>
  )
}
