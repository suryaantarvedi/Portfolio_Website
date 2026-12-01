"use client"

import React, { useEffect, useRef } from "react"
import { skillGlobe } from "@/data/skill-globe"

/* Rotating 3D skill globe. Drag to rotate, hover an icon to pause.
   Colours come from the site's CSS variables (orange accent), so it follows dark/light mode.
   Edit the skills in  data/skill-globe.ts  */

function lum(h: string) {
  const n = parseInt(h.slice(1), 16)
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    v /= 255
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
}
function mix(h: string, to: string, a: number) {
  const n = parseInt(h.slice(1), 16)
  const m = parseInt(to.slice(1), 16)
  const f = (s: number) => Math.round(((n >> s) & 255) * (1 - a) + ((m >> s) & 255) * a)
  return `rgb(${f(16)},${f(8)},${f(0)})`
}

export function SkillGlobe() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const el = wrapRef.current!
    const cv = canvasRef.current!
    const ctx = cv.getContext("2d")!
    const N = skillGlobe.length
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const pts: number[][] = []
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const t = i * Math.PI * (3 - Math.sqrt(5))
      pts.push([Math.cos(t) * r, y, Math.sin(t) * r])
    }

    let ax = -0.3, ay = 0, vx = 0, vy = reduce ? 0 : 0.004
    let hover = false, drag = false, lx = 0, ly = 0, R = 0, W = 0, H = 0
    let accent = "#ff4d00"
    let raf = 0

    function colors() {
      const cs = getComputedStyle(el)
      accent = cs.getPropertyValue("--accent-retro").trim() || "#ff4d00"
      const dark = !document.body.classList.contains("light-mode")
      skillGlobe.forEach((s, i) => {
        let c = s[2] === "accent" ? accent : s[2]
        if (/^#/.test(c)) {
          const L = lum(c)
          if (dark && L < 0.12) c = mix(c, "#ffffff", L < 0.03 ? 0.7 : 0.4)
          else if (!dark && L > 0.6) c = mix(c, "#000000", 0.35)
        }
        const n = nodeRefs.current[i]
        if (n) n.style.color = c
      })
    }

    function size() {
      W = el.clientWidth
      H = el.clientHeight
      R = Math.min(W, H) * 0.42
      cv.width = W * dpr
      cv.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    let cx = 1, sx = 0, cy = 1, sy = 0
    function proj(x: number, y: number, z: number) {
      const X = x * cy + z * sy
      let Z = -x * sy + z * cy
      const Y = y * cx - Z * sx
      Z = y * sx + Z * cx
      return [W / 2 + X * R, H / 2 + Y * R, Z]
    }
    function line(fn: (t: number) => number[], n: number, color: string, w: number) {
      let prev: number[] | null = null
      for (let i = 0; i <= n; i++) {
        const p = fn(i / n)
        if (prev) {
          const k = ((p[2] + prev[2]) / 2 + 1) / 2
          ctx.globalAlpha = 0.07 + k * 0.38
          ctx.strokeStyle = color
          ctx.lineWidth = w
          ctx.beginPath()
          ctx.moveTo(prev[0], prev[1])
          ctx.lineTo(p[0], p[1])
          ctx.stroke()
        }
        prev = p
      }
    }
    function wire() {
      ctx.clearRect(0, 0, W, H)
      // soft orange glow inside the sphere
      const g = ctx.createRadialGradient(W / 2, H / 2, R * 0.1, W / 2, H / 2, R)
      g.addColorStop(0, "rgba(255,77,0,0)")
      g.addColorStop(1, "rgba(255,77,0,0.07)")
      ctx.globalAlpha = 1
      ctx.fillStyle = g
      ctx.beginPath(); ctx.arc(W / 2, H / 2, R, 0, Math.PI * 2); ctx.fill()
      // dense mesh, all in the site's orange accent
      const SEG = 48
      for (let m = 0; m < 36; m++) {            // meridians every 10 degrees
        const a = (m * Math.PI) / 18
        line((t) => {
          const ph = -Math.PI / 2 + t * Math.PI * 2
          return proj(Math.cos(ph) * Math.cos(a), Math.sin(ph), Math.cos(ph) * Math.sin(a))
        }, SEG, accent, 0.7)
      }
      for (let m = -8; m <= 8; m++) {           // parallels every 10 degrees
        const la = (m * Math.PI) / 18
        const r = Math.cos(la), yy = Math.sin(la)
        line((t) => {
          const th = t * Math.PI * 2
          return proj(Math.cos(th) * r, yy, Math.sin(th) * r)
        }, SEG, accent, m === 0 ? 1.6 : 0.7)
      }
      // tilted rings give the criss-cross mesh look
      for (let m = 0; m < 12; m++) {
        const a = (m * Math.PI) / 12
        const ca = Math.cos(a), sa = Math.sin(a)
        line((t) => {
          const th = t * Math.PI * 2
          const x0 = Math.cos(th), y0 = Math.sin(th) * 0.7071, z0 = Math.sin(th) * 0.7071
          return proj(x0 * ca - z0 * sa, y0, x0 * sa + z0 * ca)
        }, SEG, accent, 0.5)
      }
      ctx.globalAlpha = 1
    }
    function frame() {
      if (!hover && !drag) { vy += ((reduce ? 0 : 0.004) - vy) * 0.03; vx *= 0.95 }
      if (hover && !drag) { vx *= 0.8; vy *= 0.8 }
      ay += vy
      ax += vx
      ax = Math.max(-1.2, Math.min(1.2, ax))
      cx = Math.cos(ax); sx = Math.sin(ax); cy = Math.cos(ay); sy = Math.sin(ay)
      wire()
      for (let i = 0; i < N; i++) {
        const p = pts[i], q = proj(p[0], p[1], p[2]), k = (q[2] + 1) / 2, sc = 0.6 + k * 0.55
        const n = nodeRefs.current[i]
        if (!n) continue
        n.style.transform = `translate(${q[0]}px,${q[1]}px) translate(-50%,-50%) scale(${sc.toFixed(3)})`
        n.style.opacity = (0.25 + k * 0.75).toFixed(3)
        n.style.zIndex = String(Math.round(k * 100))
      }
      raf = requestAnimationFrame(frame)
    }

    const onDown = (e: PointerEvent) => { drag = true; lx = e.clientX; ly = e.clientY; el.classList.add("drag"); el.setPointerCapture(e.pointerId) }
    const onMove = (e: PointerEvent) => { if (!drag) return; vy = (e.clientX - lx) * 0.006; vx = -(e.clientY - ly) * 0.006; lx = e.clientX; ly = e.clientY }
    const onUp = () => { drag = false; el.classList.remove("drag") }
    const enters: (() => void)[] = []
    nodeRefs.current.forEach((n) => {
      if (!n) return
      const en = () => { hover = true; n.classList.add("hot") }
      const lv = () => { hover = false; n.classList.remove("hot") }
      n.addEventListener("pointerenter", en)
      n.addEventListener("pointerleave", lv)
      enters.push(() => { n.removeEventListener("pointerenter", en); n.removeEventListener("pointerleave", lv) })
    })

    size(); colors(); frame()
    window.addEventListener("resize", size)
    el.addEventListener("pointerdown", onDown)
    el.addEventListener("pointermove", onMove)
    el.addEventListener("pointerup", onUp)
    el.addEventListener("pointercancel", onUp)
    const mo = new MutationObserver(colors) // re-colour when dark/light theme is toggled
    mo.observe(document.body, { attributes: true, attributeFilter: ["class"] })

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", size)
      el.removeEventListener("pointerdown", onDown)
      el.removeEventListener("pointermove", onMove)
      el.removeEventListener("pointerup", onUp)
      el.removeEventListener("pointercancel", onUp)
      enters.forEach((f) => f())
      mo.disconnect()
    }
  }, [])

  return (
    <div className="globe-box">
      <div className="globe-hdr">SKILL_SPHERE.EXE</div>
      <div className="globe-hint">DRAG TO ROTATE // HOVER TO PAUSE</div>
      <div className="globe" ref={wrapRef} aria-label="Rotating globe of skills">
        <canvas ref={canvasRef} className="globe-wire" />
        {skillGlobe.map((s, i) => (
          <div className="globe-node" key={s[0]} ref={(n) => { nodeRefs.current[i] = n }}>
            <span className="globe-icon" dangerouslySetInnerHTML={{ __html: s[1] }} />
            <span className="globe-label">{s[0]}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
