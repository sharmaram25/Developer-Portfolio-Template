import { getInitials, hashString } from '../../lib/utils'

// Brand-coloured gradient pairs for generated covers (Tailwind 500–700 shades).
const palettes = [
  ['#0369a1', '#a21caf'],
  ['#7c3aed', '#db2777'],
  ['#0e7490', '#4f46e5'],
  ['#c2410c', '#be185d'],
  ['#047857', '#0369a1'],
  ['#6d28d9', '#0284c7'],
]

interface ProjectCoverProps {
  title: string
  category: string
}

/**
 * Decorative cover used when a project has no image (or the image fails to load).
 * Colours are picked deterministically from the title, so every card looks distinct.
 */
export default function ProjectCover({ title, category }: ProjectCoverProps) {
  const hash = hashString(title)
  const [from, to] = palettes[hash % palettes.length]
  const angle = 120 + (hash % 90)

  return (
    <div
      aria-hidden
      className="absolute inset-0 overflow-hidden"
      style={{ background: `linear-gradient(${angle}deg, ${from}, ${to})` }}
    >
      <div className="bg-grid absolute inset-0 opacity-60 mask-radial" />
      <div className="absolute -right-10 -top-10 size-48 rounded-full bg-white/10" />
      <div className="absolute -bottom-16 -left-8 size-56 rounded-full bg-black/10" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white">
        <span className="text-6xl font-bold tracking-tight drop-shadow-sm">{getInitials(title)}</span>
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-white/85">{category}</span>
      </div>
    </div>
  )
}
