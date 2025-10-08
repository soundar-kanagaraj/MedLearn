"use client"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function CTARegister() {
  return (
    <section id="cta" className="py-12 bg-primary text-primary-foreground">
      <div className="container px-4 md:px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-balance">
          Ready to enhance your Neuro MRI Reporting Skills?
        </h2>
        <Button asChild size="lg" className="mt-6 bg-primary-foreground text-primary hover:bg-primary-foreground/90">
          <Link href="#registration">Register Now</Link>
        </Button>
      </div>
    </section>
  )
}
