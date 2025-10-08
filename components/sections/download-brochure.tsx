"use client"
import { useCallback } from "react"
import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function DownloadBrochure() {
  const onDownload = useCallback((e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // In real scenario, you might validate and log the details.
    window.open("/api/brochure", "_blank", "noopener,noreferrer")
  }, [])

  return (
    <section id="brochure" className="py-16">
      <div className="container px-4 md:px-6">
        <h2 className="text-3xl font-bold tracking-tight">Download the Brochure</h2>
        <form onSubmit={onDownload} className="mt-6 grid gap-4 max-w-xl">
          <div className="grid gap-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" required placeholder="Your name" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email ID</Label>
            <Input id="email" type="email" required placeholder="you@example.com" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="mobile">Mobile Number</Label>
            <Input id="mobile" type="tel" required placeholder="+91 90000 00000" />
          </div>
          <Button type="submit" className="w-fit">
            Download
          </Button>
        </form>
      </div>
    </section>
  )
}
