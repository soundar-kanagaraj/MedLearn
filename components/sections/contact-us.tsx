"use client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function ContactUsSection() {
  return (
    <section id="contact" className="py-16 bg-secondary/50">
      <div className="container px-4 md:px-6 grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Have Questions?</h2>
          <p className="mt-2 text-muted-foreground">
            Our dedicated support team is here to assist you with any inquiries related to the fellowship program,
            registration process, or technical support.
          </p>
          <form className="mt-6 grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="c-name">Name</Label>
              <Input id="c-name" placeholder="Your name" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="c-email">Email</Label>
              <Input id="c-email" type="email" placeholder="you@example.com" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="c-message">Message</Label>
              <Textarea id="c-message" placeholder="How can we help?" required />
            </div>
            <Button type="submit" className="w-fit">
              Send Message
            </Button>
          </form>
        </div>

        <div>
          <h3 className="text-xl font-semibold">Registration Support</h3>
          <ul className="mt-2 text-sm text-muted-foreground">
            <li>Aditi: +91 90000 11223</li>
            <li>Rahul: +91 90000 33445</li>
          </ul>

          <h3 className="mt-6 text-xl font-semibold">Escalation Support</h3>
          <ul className="mt-2 text-sm text-muted-foreground">
            <li>Karthik: +91 90000 55667</li>
            <li>Sneha: +91 90000 77889</li>
          </ul>

          <h3 className="mt-6 text-xl font-semibold">For Registered Delegates</h3>
          <ul className="mt-2 text-sm text-muted-foreground">
            <li>Mehul: +91 90000 99001</li>
            <li>Priya: +91 90000 22334</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
