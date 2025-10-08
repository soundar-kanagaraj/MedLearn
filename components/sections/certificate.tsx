"use client"
import Image from "next/image"

export function CertificateSection() {
  return (
    <section id="certificate" className="py-16">
      <div className="container px-4 md:px-6">
        <h2 className="text-3xl font-bold tracking-tight">Fellowship Certificate</h2>
        <div className="mt-6 rounded-lg border bg-card p-4">
          <Image
            src="/images/certificate-sample.jpg"
            alt="Sample Fellowship Certificate"
            width={1200}
            height={700}
            className="w-full h-auto rounded-md"
          />
        </div>
      </div>
    </section>
  )
}
