"use client"
type Item = { title: string; points: string[] }
const MODULES: Item[] = [
  {
    title: "Module 1 - Neoplasms of the Brain",
    points: [
      "Introduction and WHO classification",
      "Diffuse glioma and lymphoma",
      "Posterior fossa & pineal tumours (adult)",
      "Sellar and para-sellar lesions",
      "Intraventricular tumours and tumour-like conditions",
      "Treatment related changes in brain tumours",
      "MRI perfusion in Neuro-oncology—clinical application, tips & tricks",
      "Non-neoplastic tumour-like conditions",
      "Phakomatoses",
    ],
  },
  {
    title: "Module 2 - Neurovascular Disorders",
    points: [
      "Intracranial haemorrhage—imaging paradigm",
      "Imaging in acute ischaemic stroke (guideline updates and AI)",
      "Brain aneurysms—pre/post-treatment imaging",
      "Venous disorders of the brain",
      "Imaging in CNS vasculitis",
      "AVMs—diagnosis and treatment basics",
    ],
  },
  {
    title: "Module 3 - Infection, Inflammation, Epilepsy, Neurodegeneration",
    points: [
      "CNS infections in immunocompetent",
      "CNS infections in immunocompromised",
      "Multiple sclerosis",
      "Non-MS inflammation & mimics",
      "Imaging in Epilepsy",
      "Dementia phenotypes",
      "Movement disorders + DBS anatomy",
    ],
  },
  {
    title: "Module 4 - CSF Disorders, Skull Base, CN, Temporal Bones, Orbits, PNS",
    points: [
      "Idiopathic intracranial hypertension",
      "Intracranial hypotension—investigations & treatment",
      "Dilated ventricles in adults—approach and causes",
      "Skull base lesions",
      "Cranial nerve pathologies",
      "Temporal bone diseases",
      "Orbital pathologies",
      "Paranasal sinuses",
    ],
  },
  {
    title: "Module 5 - Trauma and Miscellaneous",
    points: [
      "Intracranial trauma",
      "Toxic/metabolic conditions—Part 1",
      "Toxic/metabolic conditions—Part 2",
      "fMRI and DTI—clinical applications",
      "Common diagnostic dilemmas (brain)",
      "Cranial vault and scalp conditions",
    ],
  },
  {
    title: "Module 6 - Spine",
    points: [
      "Spinal cord tumours and mimics",
      "Spinal intradural extramedullary lesions",
      "Myelitis—causes, patterns, mimics",
      "Vascular diseases of the spine",
      "Diagnostic dilemmas & discrepancies in spine imaging",
    ],
  },
]

export function ModulesCurriculum() {
  return (
    <section id="modules" className="py-16 bg-secondary/50">
      <div className="container px-4 md:px-6">
        <h2 className="text-3xl font-bold tracking-tight">Fellowship Modules & Curriculum</h2>
        <p className="mt-2 text-muted-foreground">150+ hours over 6 months covering 6 core Neuro MRI modules.</p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {MODULES.map((m) => (
            <div key={m.title} className="rounded-lg border bg-card p-6">
              <h3 className="font-semibold">{m.title}</h3>
              <ul className="mt-3 list-disc pl-5 text-sm text-muted-foreground space-y-1">
                {m.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
