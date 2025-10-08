"use client"

import type React from "react"

import Link from "next/link"
import { useEffect, useState } from "react"

interface NavLinkProps {
  href: string
  children: React.ReactNode
  className?: string
  appearance?: "light" | "dark"
}

export function NavLink({ href, children, className = "", appearance = "light" }: NavLinkProps) {
  const [isActive, setIsActive] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const section = document.querySelector(href)
      if (section) {
        const rect = section.getBoundingClientRect()
        setIsActive(rect.top <= 100 && rect.bottom >= 100)
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [href])

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const section = document.querySelector(href)
    if (section) {
      section.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={`${className} relative text-sm font-medium transition-colors ${
        appearance === "dark"
          ? `${isActive ? "text-white" : "text-white/70"} hover:text-white`
          : `${isActive ? "text-foreground" : "text-foreground/60"} hover:text-foreground`
      }`}
    >
      {children}
      {isActive && (
        <span
          className={`absolute -bottom-1 left-0 h-0.5 w-full ${appearance === "dark" ? "bg-white" : "bg-primary"}`}
        />
      )}
    </Link>
  )
}
