"use client"
import Image from "next/image"

export function CPDSection() {
  return (
    <section id="cpd" className="py-16 bg-secondary/50">
      <div className="container px-4 md:px-6 grid gap-8 md:grid-cols-[1fr,200px] items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">CPD Accredited Fellowship</h2>
          <p className="mt-4 text-muted-foreground">
            The MedLearn Neuro MRI Fellowship has been independently evaluated and accredited by the Continuing
            Professional Development (CPD) Standards Office. This confirms the program meets CPD standards, delivering a
            structured learning experience that enhances expertise in spine and neuroimaging.
          </p>
        </div>
        <div className="flex md:block justify-center">
          <Image
            src="/images/cpd-logo.jpg"
            alt="CPD Standards Office Logo"
            width={160}
            height={160}
            className="rounded-md"
          />
        </div>
      </div>
    </section>
  )
}
