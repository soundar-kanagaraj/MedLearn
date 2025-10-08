"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { NavLink } from "@/components/nav-link"
import { MobileNav } from "@/components/mobile-nav"
import { SectionObserver } from "@/components/section-observer"
import { BrandLogo } from "@/components/brand-logo"

import { HomeBanner } from "@/components/sections/home-banner"
import { CountdownPatch } from "@/components/sections/countdown-patch"
import { FellowshipFeatures } from "@/components/sections/fellowship-features"
import { FellowshipHighlights } from "@/components/sections/fellowship-highlights"
import { ModulesCurriculum } from "@/components/sections/modules-curriculum"
import { FacultySection } from "@/components/sections/faculty"
import { DirectorLetter } from "@/components/sections/director-letter"
import { CTARegister } from "@/components/sections/cta-register"
import { TracksSchedule } from "@/components/sections/tracks-schedule"
import { CPDSection } from "@/components/sections/cpd"
import { DownloadBrochure } from "@/components/sections/download-brochure"
import { CommunitySection } from "@/components/sections/community"
import { CertificateSection } from "@/components/sections/certificate"
import { EligibilitySection } from "@/components/sections/eligibility"
import { RegistrationSection } from "@/components/sections/registration"
import { ReferEarnSection } from "@/components/sections/refer-earn"
import { FAQsSection } from "@/components/sections/faqs"
import { ContactUsSection } from "@/components/sections/contact-us"

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#features", label: "Features" },
  { href: "#highlights", label: "Highlights" },
  { href: "#modules", label: "Curriculum" },
  { href: "#faculty", label: "Faculty" },
  { href: "#tracks", label: "Tracks" },
  { href: "#cpd", label: "CPD" },
  { href: "#registration", label: "Registration" },
  { href: "#faqs", label: "FAQs" },
  { href: "#contact", label: "Contact" },
]

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-primary text-white backdrop-blur supports-[backdrop-filter]:bg-primary/95">
        <div className="container flex h-16 items-center justify-between mx-auto">
          <Link href="/" aria-label="MedLearn" className="flex items-center text-white">
            <BrandLogo textClassName="text-xl" />
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <NavLink key={item.href} href={item.href} appearance="dark">
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Button asChild variant="ghost" className="hidden sm:inline-flex text-white/80 hover:text-white">
              <Link href="#brochure">Brochure</Link>
            </Button>
            <Button asChild className="bg-white text-primary hover:bg-gray-100">
              <Link href="#registration">Register</Link>
            </Button>
          </div>
          <MobileNav navItems={navItems} />
        </div>
      </header>

      <main className="flex-1 mx-auto">
        <CountdownPatch />
        <SectionObserver id="home">
          <HomeBanner />
        </SectionObserver>

        <SectionObserver id="features">
          <FellowshipFeatures />
        </SectionObserver>

        <SectionObserver id="highlights">
          <FellowshipHighlights />
        </SectionObserver>

        <SectionObserver id="modules">
          <ModulesCurriculum />
        </SectionObserver>

        <SectionObserver id="faculty">
          <FacultySection />
        </SectionObserver>

        <SectionObserver id="director">
          <DirectorLetter />
        </SectionObserver>

        <SectionObserver id="cta">
          <CTARegister />
        </SectionObserver>

        <SectionObserver id="tracks">
          <TracksSchedule />
        </SectionObserver>

        <SectionObserver id="cpd">
          <CPDSection />
        </SectionObserver>

        <SectionObserver id="brochure">
          <DownloadBrochure />
        </SectionObserver>

        <SectionObserver id="community">
          <CommunitySection />
        </SectionObserver>

        <SectionObserver id="certificate">
          <CertificateSection />
        </SectionObserver>

        <SectionObserver id="eligibility">
          <EligibilitySection />
        </SectionObserver>

        <SectionObserver id="registration">
          <RegistrationSection />
        </SectionObserver>

        <SectionObserver id="refer">
          <ReferEarnSection />
        </SectionObserver>

        <SectionObserver id="faqs">
          <FAQsSection />
        </SectionObserver>

        <SectionObserver id="contact">
          <ContactUsSection />
        </SectionObserver>
      </main>

      <footer className="border-t border-white/10 bg-primary text-white" id="footer">
        <div className="container px-4 py-12 mx-auto md:px-6 ">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <Link href="/" aria-label="MedLearn" className="flex items-center text-white">
                <BrandLogo textClassName="text-xl" />
              </Link>
              <p className="mt-4 text-sm text-white/70">
                Advancing Neuro MRI education with global expertise and rigorous training.
              </p>
            </div>
            <div className="grid gap-4">
              <h3 className="text-sm font-medium">Program</h3>
              <nav className="grid gap-2">
                <Link href="#modules" className="text-sm text-white/70 hover:text-white">
                  Curriculum
                </Link>
                <Link href="#faculty" className="text-sm text-white/70 hover:text-white">
                  Faculty
                </Link>
                <Link href="#cpd" className="text-sm text-white/70 hover:text-white">
                  CPD
                </Link>
              </nav>
            </div>
            <div className="grid gap-4">
              <h3 className="text-sm font-medium">Admissions</h3>
              <nav className="grid gap-2">
                <Link href="#eligibility" className="text-sm text-white/70 hover:text-white">
                  Eligibility
                </Link>
                <Link href="#registration" className="text-sm text-white/70 hover:text-white">
                  Registration
                </Link>
                <Link href="#faqs" className="text-sm text-white/70 hover:text-white">
                  FAQs
                </Link>
              </nav>
            </div>
            <div className="grid gap-4">
              <h3 className="text-sm font-medium">Contact</h3>
              <nav className="grid gap-2">
                <Link href="#contact" className="text-sm text-white/70 hover:text-white">
                  Contact Us
                </Link>
                <Link href="#brochure" className="text-sm text-white/70 hover:text-white">
                  Brochure
                </Link>
              </nav>
            </div>
          </div>
          <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-white/70">
            © {new Date().getFullYear()} MedLearn. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
