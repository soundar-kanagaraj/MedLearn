"use client"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const FAQS = [
  {
    q: "How long is the fellowship?",
    a: "It is a 6-month program with 150+ hours of learning.",
  },
  {
    q: "Are sessions recorded?",
    a: "Yes. You will get access to recorded lectures and solved case videos.",
  },
  {
    q: "Is this program CPD accredited?",
    a: "Yes. It is accredited by the CPD Standards Office.",
  },
  {
    q: "What is the batch start date?",
    a: "1st March 2026.",
  },
]

export function FAQsSection() {
  return (
    <section id="faqs" className="py-16">
      <div className="container px-4 md:px-6">
        <h2 className="text-3xl font-bold tracking-tight">FAQs</h2>
        <Accordion type="single" collapsible className="mt-6">
          {FAQS.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
