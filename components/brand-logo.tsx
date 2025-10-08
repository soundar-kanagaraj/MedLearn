type BrandLogoProps = {
  className?: string
  textClassName?: string
  withText?: boolean
}

export function BrandLogo({ className, textClassName, withText = true }: BrandLogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className || ""}`} aria-label="MedLearn">
      {/* Wordmark uses currentColor so it appears white on the primary header and dark on light surfaces */}
      {withText && <span className={`font-semibold tracking-tight ${textClassName || "text-base"}`}>MedLearn</span>}
    </div>
  )
}
