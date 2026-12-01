import React from "react"

// Icons used in the hero section. The original SVG artwork is unchanged.
const common = { xmlns: "http://www.w3.org/2000/svg", width: 20, height: 20, viewBox: "0 0 24 24" }
const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const }

const icons: Record<string, () => React.ReactElement> = {
  github: () => (
    <svg {...common} {...stroke}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
  ),
  linkedin: () => (
    <svg {...common} {...stroke}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
  ),
  x: () => (
    <svg {...common} {...stroke}><path d="M4 4l11.733 16h4.267l-11.733 -16z" /><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" /></svg>
  ),
  kaggle: () => (
    <svg {...common} fill="currentColor" stroke="none"><path d="M18.825 23.859c-.022.092-.117.141-.281.141h-3.139c-.187 0-.351-.082-.492-.248l-5.178-6.589-1.448 1.374v5.111c0 .235-.117.352-.351.352H5.505c-.236 0-.354-.117-.354-.352V.633c0-.233.118-.35.354-.35h2.431c.234 0 .351.117.351.35v15.112l5.882-5.597c.14-.14.304-.21.492-.21h3.326c.188 0 .282.046.282.14 0 .047-.024.094-.07.141l-5.342 5.064 6.018 7.962c.046.046.07.093.07.14z" /></svg>
  ),
  huggingface: () => (
    <svg {...common} {...stroke}><text x="50%" y="55%" dominantBaseline="middle" textAnchor="middle" fontSize="13" fontWeight="bold" fill="currentColor" stroke="none" fontFamily="monospace">HF</text></svg>
  ),
}

export function hasSocialIcon(id: string) {
  return id in icons
}

export function SocialIcon({ id }: { id: string }) {
  const render = icons[id]
  return render ? render() : null
}
