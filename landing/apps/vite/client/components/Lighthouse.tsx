import { useId } from "react"

type LighthouseProps = {
  lit?: boolean
  className?: string
}

const keyframes = `
@keyframes farol-sweep { 0%,100% { transform: rotate(-9deg); } 50% { transform: rotate(9deg); } }
@keyframes farol-pulse { 0%,100% { opacity: .85; } 50% { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .farol-anim { animation: none !important; } }
`

export function Lighthouse({ lit = true, className }: LighthouseProps) {
  const id = useId().replace(/:/g, "")
  const towerClip = `tower-${id}`
  const beamGrad = `beam-${id}`
  const glow = `glow-${id}`
  const beamGradL = `beaml-${id}`

  return (
    <svg viewBox="0 0 400 420" className={className} role="img" aria-label="Farol aceso com feixes de luz" data-oid="0f87ed68ef" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="element:style|element:defs|element:g|element:path|expression:d450904d7b8f|expression:3b722f177da6|element:path|element:rect|element:rect|element:rect|element:rect|element:rect|element:g|element:path|element:g|element:rect|element:rect|element:path|element:path|element:path|element:path" data-oid-classname-dynamic="true">
      <style>{keyframes}</style>
      <defs>
        <linearGradient id={beamGrad} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#FFC857" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#FFC857" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={beamGradL} x1="1" x2="0" y1="0" y2="0">
          <stop offset="0%" stopColor="#FFC857" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#FFC857" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={glow}>
          <stop offset="0%" stopColor="#FFC857" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#FFC857" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#FFC857" stopOpacity="0" />
        </radialGradient>
        <clipPath id={towerClip}>
          <path d="M176 150 H224 L240 350 H160 Z" />
        </clipPath>
      </defs>

      <g className="fill-foreground">
        <circle cx="60" cy="60" r="2" opacity="0.7" />
        <circle cx="330" cy="40" r="1.6" opacity="0.6" />
        <circle cx="350" cy="170" r="2" opacity="0.5" />
        <circle cx="40" cy="210" r="1.4" opacity="0.5" />
        <circle cx="110" cy="30" r="1.2" opacity="0.6" />
        <circle cx="290" cy="250" r="1.4" opacity="0.4" />
      </g>
      <path d="M86 150 a22 22 0 1 0 22 -26 a17 17 0 1 1 -22 26 Z" className="fill-input" opacity="0.6" />

      {lit && (
        <g
          className="farol-anim"
          style={{ transformOrigin: "200px 122px", transformBox: "view-box", animation: "farol-sweep 7s ease-in-out infinite" }}
        >
          <path d="M200 122 L400 70 L400 175 Z" fill={`url(#${beamGrad})`} />
          <path d="M200 122 L0 70 L0 175 Z" fill={`url(#${beamGradL})`} />
        </g>
      )}
      {lit && (
        <circle cx="200" cy="122" r="60" fill={`url(#${glow})`} className="farol-anim" style={{ animation: "farol-pulse 3s ease-in-out infinite" }} />
      )}

      <path d="M180 92 Q200 70 220 92 Z" className="fill-accent" />
      <rect x="198" y="64" width="4" height="10" rx="2" className="fill-accent" />
      <rect x="182" y="92" width="36" height="48" rx="4" className="fill-card" />
      <rect x="188" y="100" width="24" height="34" rx="3" className={lit ? "fill-primary" : "fill-muted"} />
      <rect x="198" y="100" width="4" height="34" className="fill-card" opacity="0.6" />
      <rect x="166" y="140" width="68" height="10" rx="3" className="fill-foreground" />
      <g className="fill-card">
        <rect x="172" y="142" width="4" height="6" />
        <rect x="182" y="142" width="4" height="6" />
        <rect x="192" y="142" width="4" height="6" />
        <rect x="204" y="142" width="4" height="6" />
        <rect x="214" y="142" width="4" height="6" />
        <rect x="224" y="142" width="4" height="6" />
      </g>

      <path d="M176 150 H224 L240 350 H160 Z" className="fill-foreground" />
      <g clipPath={`url(#${towerClip})`} className="fill-accent">
        <rect x="150" y="186" width="100" height="34" />
        <rect x="150" y="262" width="100" height="34" />
        <rect x="200" y="150" width="50" height="200" className="fill-background" opacity="0.18" />
      </g>
      <rect x="194" y="160" width="12" height="16" rx="6" className="fill-secondary" />
      <rect x="194" y="232" width="12" height="16" rx="6" className="fill-secondary" />
      <path d="M188 350 V322 a12 12 0 0 1 24 0 V350 Z" className="fill-secondary" />

      <path d="M110 360 Q200 336 290 360 L300 380 H100 Z" className="fill-secondary" />
      <path d="M40 384 Q70 372 100 384 T160 384 T220 384 T280 384 T340 384 T370 384" fill="none" className="stroke-accent" strokeWidth="5" strokeLinecap="round" />
      <path d="M80 404 Q110 394 140 404 T200 404 T260 404 T320 404" fill="none" className="stroke-muted" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}
