"use client"
import Image from "next/image"

export function DirectorLetter() {
  return (
    <section id="director" className="py-16 bg-secondary/50">
      <div className="container px-4 md:px-6 grid gap-8 md:grid-cols-[200px,1fr] items-start">
        <div className="flex md:block justify-center">
          <Image
            src="/program-director-portrait.jpg"
            alt="Prof. (Dr.) A. Sharma"
            width={200}
            height={200}
            className="rounded-lg"
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Letter from the Program Director</h2>
          <div className="mt-4 space-y-4 text-muted-foreground">
            <p>
              Radiology continues to evolve rapidly, with advanced Neuro MRI now standing at the forefront of modern
              patient care. This program has been designed by highly recognized experts to help radiologists report
              neuro MRI cases with greater precision and confidence.
            </p>
            <p>
              The MedLearn Neuro MRI Fellowship is a 6-month training program structured to provide a high-yield,
              case-based learning experience that seamlessly fits into the demanding schedule of practicing
              radiologists, residents, and trainees. Throughout the program, fellows engage with complex real-world
              cases, receive mentorship from international faculty, and refine their interpretative and diagnostic
              skills.
            </p>
            <p>
              This fellowship stands out for its academically rigorous curriculum and unparalleled faculty access.
              Participants progress through expertly designed recorded modules at their own pace, while interactive live
              sessions offer direct mentorship and detailed case-based feedback.
            </p>
            <p>
              Our mission extends beyond individual skill enhancement — it is about advancing radiology practice
              globally. I look forward to guiding you through an enriching journey that sharpens diagnostic precision,
              nurtures professional excellence, and contributes meaningfully to global standards in patient care.
            </p>
          </div>
          <div className="mt-4">
            <div className="font-semibold">Prof. (Dr.) A. Sharma</div>
            <div className="text-sm text-muted-foreground">
              Program Director, MedLearn Neuro MRI Fellowship
              <br />
              Consultant & Clinical Director, Diagnostic and Interventional Neuroradiology
              <br />
              London, United Kingdom
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
