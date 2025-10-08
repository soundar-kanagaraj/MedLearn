"use client"
import { useEffect, useMemo, useState } from "react"

export function CountdownPatch({
  startDate = "2026-03-01",
}: {
  startDate?: string
}) {
  const [now, setNow] = useState<Date>(new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(t)
  }, [])
  const days = useMemo(() => {
    const start = new Date(startDate + "T00:00:00")
    const diff = start.getTime() - now.getTime()
    return Math.ceil(diff / (1000 * 60 * 60 * 24))
  }, [now, startDate])

  // Show only within [0, 30] days
  if (days > 30 || days < 0) return null

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 rounded-md bg-primary text-primary-foreground px-4 py-3 shadow-lg"
    >
      <span className="font-medium">
        Batch starts in {days} day{days === 1 ? "" : "s"}
      </span>
    </div>
  )
}
