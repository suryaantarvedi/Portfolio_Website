"use client"

import React, { useState, useRef, useEffect } from "react"
import { content } from "@/data/content"
import { SocialIcon, hasSocialIcon } from "@/components/social-icons"
import { SkillGlobe } from "@/components/skill-globe"
import { AskAI } from "@/components/ask-ai"

/* ---------------------------------------------------------------------------
   Layout file. Your text, links and images live in  data/content.ts
   --------------------------------------------------------------------------- */

const GREEK = ["ALPHA", "BETA", "GAMMA", "DELTA", "EPSILON", "ZETA", "ETA", "THETA", "IOTA", "KAPPA"]
const FEATURED_PROJECTS = 3

// Turns [u]text[/u], [a]text[/a], [b]text[/b] into the highlighted spans used in the About section
function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = []
  const re = /\[(u|a|b)\]([\s\S]*?)\[\/\1\]/g
  let last = 0
  let m: RegExpExecArray | null
  let i = 0
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index))
    const style: React.CSSProperties =
      m[1] === "u"
        ? { color: "var(--text-primary)", borderBottom: "1px solid var(--border-color)" }
        : m[1] === "a"
          ? { color: "var(--accent-retro)", fontWeight: "bold" }
          : { color: "var(--text-primary)", fontWeight: "bold" }
    parts.push(<span key={i++} style={style}>{m[2]}</span>)
    last = m.index + m[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return <>{parts}</>
}

function hexToRgb(hex: string) {
  const h = hex.replace("#", "")
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16)
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`
}

function WindowControls() {
  return (
    <div className="window-controls">
      <button className="window-btn" aria-label="Minimize"><span className="minimize-icon"></span></button>
      <button className="window-btn" aria-label="Maximize"><span className="maximize-icon"></span></button>
      <button className="window-btn window-close" aria-label="Close"><span className="close-icon"></span></button>
    </div>
  )
}

type Project = (typeof content.projects)[number]

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <div className="project-card">
      {project.underConstruction && (
        <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(0, 0, 0, 0.85)", backdropFilter: "blur(3px)", zIndex: 30, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", border: "2px dashed var(--accent-retro)" }}>
          <div style={{ background: "var(--accent-retro)", color: "var(--text-primary)", padding: "8px 16px", fontFamily: "monospace", fontWeight: "900", letterSpacing: "2px", transform: "rotate(-2deg)", boxShadow: "4px 4px 0px #000" }}>
            [ SYS_LOCK: UNDER_CONSTRUCTION ]
          </div>
          <p style={{ color: "var(--accent-retro)", fontSize: "0.75rem", fontFamily: "monospace", marginTop: "16px", textTransform: "uppercase" }}>
            <span className="cursor-blink">_</span> Deployment pending
          </p>
        </div>
      )}
      <div className="project-overlay">
        {project.githubUrl && (
          <a href={project.githubUrl} className="overlay-link" target="_blank" rel="noopener noreferrer">GITHUB</a>
        )}
        {project.liveUrl && (
          <a href={project.liveUrl} className="overlay-link" target="_blank" rel="noopener noreferrer">{project.liveLabel}</a>
        )}
      </div>
      <div className="window-header" style={{ background: "var(--border-color)", color: "var(--text-primary)" }}>
        <span>{`PROJECT_${GREEK[index % GREEK.length]} // ${project.shortName}`}</span>
        <WindowControls />
      </div>
      <img src={project.image} alt={project.imageAlt} className="project-img" />
      <div className="project-info">
        <span className="project-tag">{project.tags}</span>
        <h3 className="project-title" style={{ color: "var(--text-primary)" }}>{project.title}</h3>
        <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>{project.description}</p>
      </div>
    </div>
  )
}

const heroSocialStyle: React.CSSProperties = { display: "flex", alignItems: "center", justifyContent: "center", width: "42px", height: "42px", border: "1px solid var(--border-color)", background: "var(--surface)", borderRadius: "8px", color: "var(--text-secondary)", transition: "all 0.2s" }

const footerLinkStyle: React.CSSProperties = { color: "var(--text-primary)", textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", border: "1px solid var(--border-color)", background: "var(--surface)", padding: "12px 16px", fontSize: "0.75rem", transition: "all 0.2s" }

const sectionHeaderBox: React.CSSProperties = { display: "flex", alignItems: "center", borderBottom: "1px solid var(--border-color)", paddingBottom: "8px", marginBottom: "40px" }
const sectionLabel: React.CSSProperties = { color: "var(--accent-retro)", fontSize: "0.8rem", fontWeight: "bold" }

function skillLine(s: { level: string; bars: number; label: string }) {
  const filled = Math.max(0, Math.min(20, s.bars))
  return `[${"█".repeat(filled)}${"░".repeat(20 - filled)}] ${s.level.padEnd(13)}- ${s.label}`
}

export default function Home() {
  const c = content

  const [showScrollTop, setShowScrollTop] = useState(false)
  const [uptime, setUptime] = useState(0)
  const [showAllProjects, setShowAllProjects] = useState(false)
  const [askMode, setAskMode] = useState(false)
  const [visits, setVisits] = useState("---")
  const [terminalInput, setTerminalInput] = useState("")

  // Theme & Form State
  const [isLightMode, setIsLightMode] = useState(false)
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error" | "draft">("idle")

  // Terminal refs
  const terminalContainerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Initial terminal history auto-runs the skills and contact scripts
  const [terminalHistory, setTerminalHistory] = useState<string[]>([
    "guest@system:~$ fetch skills --all",
    "> Analyzing system core competencies...",
    ...c.skills.map(skillLine),
    " ",
    "guest@system:~$ run contact_protocol.sh",
    "> Establishing secure peer-to-peer data tunnel connection... _",
    " ",
    "Type 'help' to view available commands, or 'whoami' for system admin details.",
  ])

  // Terminal auto-scroll
  useEffect(() => {
    if (terminalContainerRef.current) {
      terminalContainerRef.current.scrollTop = terminalContainerRef.current.scrollHeight
    }
  }, [terminalHistory])

  // Apply theme to body
  useEffect(() => {
    if (isLightMode) {
      document.body.classList.add("light-mode")
    } else {
      document.body.classList.remove("light-mode")
    }
  }, [isLightMode])

  useEffect(() => {
    // --- PAGE VIEW COUNTER (optional: set pageViewCounter.host in data/content.ts) ---
    const host = c.pageViewCounter.host
    if (host) {
      const cachedViews = localStorage.getItem("portfolio_views")
      if (cachedViews) {
        setVisits(cachedViews)
      }

      const primaryCounter = `https://abacus.jasoncameron.dev/hit/${host}/visits`
      const backupCounter = `https://counter.avikalp.workers.dev/api/${host}/views/main-landing?format=svg&label=views`

      fetch(primaryCounter)
        .then((res) => {
          if (!res.ok) throw new Error(`Primary counter HTTP ${res.status}`)
          return res.json()
        })
        .then((data) => {
          if (typeof data?.value !== "number") throw new Error("Invalid primary counter response")
          const formatted = data.value.toString().padStart(5, "0")
          setVisits(formatted)
          localStorage.setItem("portfolio_views", formatted)
        })
        .catch((primaryError) => {
          console.warn("Primary counter failed. Switching to backup.", primaryError)
          fetch(backupCounter)
            .then((res) => {
              if (!res.ok) throw new Error(`Backup counter HTTP ${res.status}`)
              return res.text()
            })
            .then((svg) => {
              const numbers = svg.match(/>\s*(\d+)\s*</g)
              if (!numbers || numbers.length === 0) throw new Error("Could not read backup counter value")
              const lastNumber = numbers[numbers.length - 1].replace(/[^\d]/g, "")
              const count = Number(lastNumber)
              if (!Number.isFinite(count)) throw new Error("Invalid backup counter value")
              const formatted = count.toString().padStart(5, "0")
              setVisits(formatted)
              localStorage.setItem("portfolio_views", formatted)
            })
            .catch((backupError) => {
              console.error("Both counters failed.", backupError)
              const cached = localStorage.getItem("portfolio_views")
              if (cached) setVisits(cached)
            })
        })
    }

    // Session uptime timer
    const timer = setInterval(() => {
      setUptime((prev) => prev + 1)
    }, 1000)

    function updateClock() {
      const now = new Date()
      const timeStr =
        now.getHours().toString().padStart(2, "0") +
        ":" +
        now.getMinutes().toString().padStart(2, "0") +
        ":" +
        now.getSeconds().toString().padStart(2, "0")

      const statusElement = document.querySelector(".system-status")
      if (statusElement) {
        statusElement.textContent = `SYS_UP: ${timeStr} | CPU: ${Math.floor(Math.random() * 20) + 5}%`
      }
    }

    updateClock()
    const clockInterval = setInterval(updateClock, 1000)

    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500)
    }
    window.addEventListener("scroll", handleScroll)

    return () => {
      clearInterval(timer)
      clearInterval(clockInterval)
      window.removeEventListener("scroll", handleScroll)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const formatUptime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600).toString().padStart(2, "0")
    const mins = Math.floor((seconds % 3600) / 60).toString().padStart(2, "0")
    const secs = (seconds % 60).toString().padStart(2, "0")
    return `${hrs}:${mins}:${secs}`
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const cmd = terminalInput.trim().toLowerCase()
    if (!cmd) return

    const builtInHelp = [
      ["whoami", "Display system administrator identity."],
      ["skills", "Execute core competency readout."],
      ["resume", "Locate admin resume protocol."],
      ["projects", "Fetch deployment architecture list."],
      ["contact", "View secure endpoint tunnels."],
    ]

    let response: string[] = []
    const custom = c.customCommands.find((x) => x.command.toLowerCase() === cmd)

    if (cmd === "help") {
      response = [
        "AVAILABLE SECURE PROTOCOLS:",
        ...builtInHelp.map(([n, d]) => `  ${n.padEnd(19)}- ${d}`),
        ...c.customCommands.map((x) => `  ${x.command.padEnd(19)}- ${x.description}`),
        `  ${"clear".padEnd(19)}- Wipe console terminal history cache.`,
      ]
    } else if (cmd === "whoami") {
      response = [...c.whoami]
    } else if (cmd === "skills") {
      response = ["> Analyzing system core competencies...", ...c.skills.map(skillLine)]
    } else if (cmd === "resume") {
      response = ["> Locating administrator resume...", "  File located successfully.", "  Please click [ GET_RESUME.PDF ] in the main header to initiate transfer."]
    } else if (cmd === "projects") {
      response = [
        "> Querying deployment logs...",
        ...c.projects.map((p, i) => `  [${String(i + 1).padStart(2, "0")}] ${p.shortName.padEnd(16)} - ${p.category}`),
        "  Scroll to [ SEC_02 ] for full visual interfaces.",
      ]
    } else if (cmd === "contact") {
      response = ["> Opening comms port...", `  [@] ${c.email}`, `  [LOC] ${c.location}`, "  Status: OPEN for collaborations. Use SEC_05 to transmit payload."]
    } else if (custom) {
      response = [...custom.output]
    } else if (cmd === "clear") {
      setTerminalHistory([])
      setTerminalInput("")
      return
    } else {
      response = [`ERROR: Command '${cmd}' unrecognized by mainframe core security layer.`]
    }

    setTerminalHistory((prev) => [...prev, `guest@system:~$ ${terminalInput}`, ...response])
    setTerminalInput("")

    // Terminal focus lock
    setTimeout(() => {
      inputRef.current?.focus()
    }, 10)
  }

  // Background Formspree interceptor
  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const formspreeId = c.contact.formspreeId.trim()

    if (!formspreeId) {
      if (!c.email) {
        setFormStatus("error")
        return
      }

      const name = String(data.get("name") ?? "")
      const email = String(data.get("email") ?? "")
      const message = String(data.get("message") ?? "")
      const subject = `Portfolio contact from ${name}`
      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`
      window.location.href = `mailto:${c.email}?${new URLSearchParams({ subject, body }).toString()}`
      setFormStatus("draft")
      setTimeout(() => setFormStatus("idle"), 6000)
      return
    }

    setFormStatus("submitting")
    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      })
      if (response.ok) {
        setFormStatus("success")
        form.reset()
        setTimeout(() => setFormStatus("idle"), 4000)
      } else {
        setFormStatus("error")
        setTimeout(() => setFormStatus("idle"), 4000)
      }
    } catch (error) {
      console.error("Contact form submission failed:", error)
      setFormStatus("error")
      setTimeout(() => setFormStatus("idle"), 4000)
    }
  }

  // Footer link order: GitHub, LinkedIn, X, Kaggle, HuggingFace, mail, Discord, resume
  const socialById = (id: string) => c.socials.find((s) => s.id === id)
  const footerLinks: { key: string; label: string; href: string }[] = [
    ...["github", "linkedin", "x", "kaggle", "huggingface"].map((id) => ({ key: id, label: socialById(id)?.label ?? id.toUpperCase(), href: socialById(id)?.url ?? "" })),
    { key: "mail", label: "SECURE_PING", href: c.email ? `mailto:${c.email}` : "" },
    { key: "discord", label: socialById("discord")?.label ?? "DISCORD", href: socialById("discord")?.url ?? "" },
    { key: "resume", label: "RESUME_PDF", href: c.resume.file },
  ].filter((l) => l.href)

  const featured = c.projects.slice(0, FEATURED_PROJECTS)
  const archive = c.projects.slice(FEATURED_PROJECTS)

  return (
    <>
      {showScrollTop && (
        <button onClick={scrollToTop} className="scroll-to-top" aria-label="Scroll to top">
          <span className="scroll-arrow">↑</span>
        </button>
      )}

      {/* Header Section */}
      <header>
        <div className="container" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px", padding: "16px 0" }}>

          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div className="logo glitch-hover" onClick={scrollToTop} style={{ fontSize: "1.2rem", fontWeight: "bold", whiteSpace: "nowrap", cursor: "pointer", textTransform: "uppercase" }}>
              {c.brandLabel}
            </div>
            {/* THEME TOGGLE BUTTON */}
            <button
              onClick={() => setIsLightMode(!isLightMode)}
              className="glitch-hover"
              style={{ background: "transparent", border: "1px solid var(--accent-retro)", color: "var(--accent-retro)", padding: "4px 8px", fontSize: "0.6rem", fontFamily: "monospace", cursor: "pointer", fontWeight: "bold" }}
            >
              {isLightMode ? "[ DARK_OS ]" : "[ LIGHT_OS ]"}
            </button>
          </div>

          <nav className="nav-links" style={{ display: "flex", flexWrap: "wrap", gap: "16px", justifyContent: "center", fontSize: "0.75rem" }}>
            <a href="#about">ABOUT ME</a>
            <a href="#work">PROJECTS</a>
            <a href="#experience">EXPERIENCE</a>
            <a href="#skills">SKILLS</a>
            <a href="#contact">CONTACT</a>
          </nav>
          <div className="system-status" style={{ fontSize: "0.75rem", color: "var(--accent-retro)", whiteSpace: "nowrap", textAlign: "right" }}>
            SYS_UP: 00:00:00 | CPU: --%
          </div>
        </div>
      </header>

      <div className="container">
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-content">
            <p style={{ color: "var(--accent-retro)", marginBottom: "10px" }}>{"[ INITIALIZING PROTOCOL... ]"}</p>
            <h2 style={{ fontSize: "1.2rem", color: "var(--text-secondary)", marginBottom: "8px", fontFamily: "monospace", letterSpacing: "2px" }}>
              {c.nameHandle}
            </h2>
            <h1 style={{ textTransform: "uppercase", fontSize: "clamp(2rem, 8vw, 3.5rem)", lineHeight: "1.1", marginTop: "8px", marginBottom: "16px", color: "var(--text-primary)" }}>
              {c.headline.before} <span>{c.headline.accent}</span> {c.headline.after}
            </h1>
            <p style={{ fontSize: "1.2rem", lineHeight: "1.8", maxWidth: "600px", color: "var(--text-secondary)" }}>
              {c.heroText}
            </p>

            {/* Front Page Action Controls & Social Nodes */}
            <div style={{ display: "flex", alignItems: "center", flexDirection: "row", flexWrap: "wrap", gap: "12px", marginTop: "24px", width: "100%" }}>
              <a href="#work" className="btn-retro" style={{ margin: 0, transition: "all 0.2s ease" }}>
                EXPLORE FILES
              </a>
              <a href={c.resume.file} download={c.resume.downloadName} className="glitch-hover" style={{ margin: 0, padding: "10px 20px", background: "transparent", color: "var(--accent-retro)", border: "1px solid var(--accent-retro)", fontFamily: "monospace", fontSize: "0.8rem", fontWeight: "bold", textDecoration: "none", display: "inline-flex", alignItems: "center", whiteSpace: "nowrap" }}>
                GET_RESUME.PDF
              </a>

              <div style={{ display: "flex", gap: "12px" }}>
                {/* Social Nodes mapped to CSS vars */}
                {c.socials.filter((s) => s.url && hasSocialIcon(s.id)).map((s) => (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={heroSocialStyle}
                    onMouseOver={(e) => { e.currentTarget.style.borderColor = "var(--accent-retro)"; e.currentTarget.style.color = "var(--accent-retro)" }}
                    onMouseOut={(e) => { e.currentTarget.style.borderColor = "var(--border-color)"; e.currentTarget.style.color = "var(--text-secondary)" }}
                  >
                    <SocialIcon id={s.id} />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="window-frame">
            <div className="window-header">
              <span>{askMode ? "ASK_AI.EXE" : c.heroImageWindowTitle}</span>
              <span style={{ display: "inline-flex", alignItems: "center" }}>
                <button type="button" className="ai-badge" style={{ marginRight: 0 }} onClick={() => setAskMode((v) => !v)} aria-label="Toggle AI assistant">[ AI ]</button>
              </span>
            </div>
            {askMode ? (
              <AskAI onBack={() => setAskMode(false)} />
            ) : (
              <div className="profile-panel font-mono">
                <button type="button" className="ai-hint" onClick={() => setAskMode(true)}>Chat with Surya's AI assistant ↑</button>
                <div className="profile-line">{"{"}</div>
                {c.heroProfile.entries.map((e) => (
                  <div className="profile-line profile-entry" key={e.key}>
                    <span className="profile-key">"{e.key}"</span>
                    <span className="profile-colon">: </span>
                    {Array.isArray(e.value) ? (
                      <span className="profile-tags">
                        {e.value.map((v) => (<span className="profile-tag" key={v}>{v}</span>))}
                      </span>
                    ) : (
                      <span className={e.highlight ? "profile-val profile-val-accent" : "profile-val"}>"{e.value}"</span>
                    )}
                  </div>
                ))}
                <div className="profile-line">{"}"}</div>
              </div>
            )}
          </div>
        </section>

        {/* Real-time Engineering Stats Bar */}
        <div className="stats-bar font-mono">
          {c.stats.map((s) => (
            <div className="stat-item" key={s.label}><div className="stat-val" style={{ color: "var(--accent-retro)" }}>{s.value}</div><div className="stat-label">{s.label}</div></div>
          ))}
          <div className="stat-item"><div className="stat-val" style={{ color: "var(--accent-retro)" }}><span className="tabular-nums">{formatUptime(uptime)}</span></div><div className="stat-label">SESSION_UPTIME</div></div>
          <div className="stat-item"><div className="stat-val" style={{ color: "var(--accent-retro)" }}>{visits}</div><div className="stat-label">PAGE_VIEWS</div></div>
        </div>

        {/* SEC_01: About Me Terminal Sector */}
        <section id="about" style={{ scrollMarginTop: "80px", marginTop: "60px", marginBottom: "60px" }} className="font-mono">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid var(--border-color)", paddingBottom: "8px", marginBottom: "24px" }}>
            <span style={sectionLabel}>{c.about.sectionLabel}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "32px", alignItems: "start" }}>
            <div style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: "1.6" }}>
              <h2 style={{ color: "var(--text-primary)", fontSize: "1.8rem", fontWeight: "900", textTransform: "uppercase", marginBottom: "16px", letterSpacing: "-0.05em" }}>
                {c.about.heading.before} <span style={{ background: "linear-gradient(to right, #00f2fe, #9b51e0)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{c.about.heading.accent}</span>
              </h2>
              {c.about.paragraphs.map((p, i) => (
                <p key={i} style={{ marginBottom: "14px" }}>
                  <RichText text={p} />
                </p>
              ))}
              <p style={{ color: "var(--text-secondary)", fontSize: "0.75rem", borderLeft: "2px solid var(--border-color)", paddingLeft: "12px", fontStyle: "italic" }}>
                {c.about.quote}
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {c.about.cards.map((card) => (
                <div key={card.title} style={{ border: "1px solid var(--border-color)", background: "var(--surface)", padding: "16px" }}>
                  <h3 style={{ fontSize: "0.75rem", color: "var(--accent-retro)", textTransform: "uppercase", fontWeight: "bold", margin: "0 0 6px 0", letterSpacing: "0.05em" }}>{card.title}</h3>
                  <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", margin: 0, lineHeight: "1.5" }}>{card.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SEC_02: Portfolio Deployments */}
        <section id="work" style={{ scrollMarginTop: "80px", marginTop: "80px", marginBottom: "80px" }} className="font-mono">
          <div style={sectionHeaderBox}>
            <span style={sectionLabel}>[ SEC_02 // PORTFOLIO_DEPLOYMENTS ]</span>
          </div>
          <h2 className="section-title" style={{ color: "var(--text-primary)" }}>Latest Deployments</h2>
          <div className="portfolio-grid">
            {featured.map((p, i) => (
              <ProjectCard key={p.shortName + i} project={p} index={i} />
            ))}
          </div>

          {showAllProjects && archive.length > 0 && (
            <div className="portfolio-grid" style={{ marginTop: "30px", animation: "fadeIn 0.3s ease-in" }}>
              {archive.map((p, i) => (
                <ProjectCard key={p.shortName + i} project={p} index={FEATURED_PROJECTS + i} />
              ))}
            </div>
          )}

          {archive.length > 0 && (
            <div style={{ display: "flex", justifyContent: "center", marginTop: "40px", width: "100%" }}>
              <button onClick={() => setShowAllProjects(!showAllProjects)} className="btn-retro" style={{ cursor: "crosshair", fontFamily: "monospace", letterSpacing: "1px", fontSize: "0.85rem", padding: "12px 24px" }}>
                {showAllProjects ? "[-] COLLAPSE_DIRECTORY" : "[+] EXPAND_ARCHIVE"}
              </button>
            </div>
          )}
        </section>

        {/* SEC_03: Experience Tracking */}
        <section id="experience" style={{ scrollMarginTop: "80px", marginTop: "80px", marginBottom: "80px" }} className="font-mono">
          <div style={sectionHeaderBox}>
            <span style={sectionLabel}>[ SEC_03 // CHRONOLOGICAL_LOGS ]</span>
          </div>

          <h2 style={{ color: "var(--text-primary)", fontSize: "1.8rem", fontWeight: "900", textTransform: "uppercase", marginBottom: "32px", letterSpacing: "-0.05em" }}>
            JOURNEY // <span style={{ background: "linear-gradient(to right, #00f2fe, #fa541c, #9b51e0)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>HISTORY</span>
          </h2>

          <div style={{ position: "relative", maxWidth: "800px", margin: "0 auto", paddingLeft: "20px" }}>
            <div style={{ position: "absolute", left: "0", top: "8px", bottom: "8px", width: "2px", background: "linear-gradient(to bottom, #00f2fe 0%, #fa541c 50%, #9b51e0 100%)" }}></div>

            {c.experience.map((exp, idx) => {
              const isLast = idx === c.experience.length - 1
              const rgb = hexToRgb(exp.color)
              return (
                <div key={exp.title + idx} style={{ position: "relative", ...(isLast ? {} : { marginBottom: "40px" }), paddingLeft: "20px" }}>
                  <div style={{ position: "absolute", left: "-24px", top: "4px", width: "10px", height: "10px", backgroundColor: exp.color, border: "2px solid var(--surface)" }}></div>
                  <div style={{ border: "1px solid var(--border-color)", background: "var(--surface)", padding: "20px" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "10px", borderBottom: "1px dashed var(--border-color)", paddingBottom: "6px", marginBottom: "12px" }}>
                      <div>
                        <span style={{ fontSize: "0.65rem", color: exp.color, border: `1px solid rgba(${rgb},0.3)`, padding: "2px 6px", background: `rgba(${rgb},0.05)`, marginRight: "8px" }}>{exp.type}</span>
                        <h3 style={{ display: "inline-block", fontSize: "1rem", fontWeight: "bold", color: "var(--text-primary)", margin: 0 }}>{exp.title}</h3>
                      </div>
                      <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>{exp.period}</span>
                    </div>
                    <h4 style={{ fontSize: "0.8rem", color: "var(--accent-retro)", margin: "0 0 12px 0", fontWeight: "bold" }}>{exp.organization}</h4>
                    <ul style={{ margin: "0 0 16px 0", paddingLeft: "16px", color: "var(--text-secondary)", fontSize: "0.8rem" }} className="space-y-2">
                      {exp.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      {exp.tags.map((tag) => (
                        <span key={tag} style={{ fontSize: "0.65rem", color: "var(--text-secondary)", border: "1px solid var(--border-color)", padding: "2px 8px", background: "var(--bg-color)" }}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      </div>

      {/* Marquee */}
      <div className="marquee-container">
        <div className="marquee-text" style={{ fontFamily: "monospace", letterSpacing: "2px" }}>
          {[...c.marquee, ...c.marquee].map((item, i) => (
            <span key={i}>{item} • </span>
          ))}
        </div>
      </div>

      <div className="container">
        {/* SEC_04: Interactive Terminal Console Section */}
        <section
          id="skills"
          style={{
            scrollMarginTop: "80px",
            marginTop: "80px",
            marginBottom: "80px",
          }}
        >
          <div style={sectionHeaderBox}>
            <span style={sectionLabel}>
              [ SEC_04 // SKILL_SPHERE ]
            </span>
          </div>
          <SkillGlobe />
        </section>

        {/* SEC_05: Communication Port */}
        <section id="contact" style={{ scrollMarginTop: "80px", marginTop: "100px", marginBottom: "60px" }} className="font-mono">
          <div style={sectionHeaderBox}>
            <span style={sectionLabel}>[ SEC_05 // COMMUNICATION_PORT ]</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5 space-y-6">
              <h2 style={{ color: "var(--text-primary)", fontSize: "1.8rem", fontWeight: "900", textTransform: "uppercase", letterSpacing: "-0.05em", marginBottom: "16px", display: "flex", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
                <span>{c.contact.heading.before} <span style={{ background: "linear-gradient(to right, #00f2fe, #9b51e0)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{c.contact.heading.accent}</span></span>
                <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)", fontWeight: "normal", letterSpacing: "2px", borderLeft: "2px solid var(--border-color)", paddingLeft: "12px" }}>[ CONTACT_ME ]</span>
              </h2>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem", lineHeight: "1.6" }}>
                {c.contact.intro}
              </p>

              <div style={{ border: "1px solid var(--border-color)", background: "var(--surface)", padding: "20px" }}>
                <h3 style={{ fontSize: "0.75rem", color: "var(--text-primary)", textTransform: "uppercase", fontWeight: "bold", marginBottom: "16px" }}>// SECURE_ENDPOINTS</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <span style={{ color: "var(--accent-retro)" }}>[MAIL]</span>
                    <a href={`mailto:${c.email}`} className="glitch-hover" style={{ color: "var(--text-primary)", textDecoration: "none", borderBottom: "1px dashed var(--accent-retro)" }}>
                      [ DECRYPT_MAILTO ]
                    </a>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <span style={{ color: "var(--accent-retro)" }}>[LOC ]</span> <span>{c.location}</span>
                  </div>
                </div>
              </div>

              <div style={{ border: "1px solid var(--accent-retro)", background: "rgba(250, 84, 28, 0.05)", padding: "20px" }}>
                <h3 style={{ fontSize: "0.75rem", color: "var(--accent-retro)", textTransform: "uppercase", fontWeight: "bold", marginBottom: "8px" }}>STATUS: OPEN</h3>
                <p style={{ fontSize: "0.75rem", color: "var(--text-primary)", margin: 0 }}>{c.contact.status}</p>
              </div>
            </div>

            {/* DYNAMIC FORMSPREE INTERCEPTOR */}
            <div className="md:col-span-7">
              <form onSubmit={handleContactSubmit} style={{ border: "1px solid var(--border-color)", background: "var(--surface)", padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label style={{ fontSize: "0.7rem", color: "var(--text-secondary)", textTransform: "uppercase" }}>IDENTIFIER [NAME]</label>
                    <input type="text" name="name" required placeholder="guest_user" style={{ background: "var(--bg-color)", border: "1px solid var(--border-color)", padding: "10px", color: "var(--text-primary)", fontSize: "0.8rem", fontFamily: "monospace", outline: "none" }} disabled={formStatus === "submitting"} />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label style={{ fontSize: "0.7rem", color: "var(--text-secondary)", textTransform: "uppercase" }}>RETURN_ADDRESS [EMAIL]</label>
                    <input type="email" name="email" required placeholder="user@node.com" style={{ background: "var(--bg-color)", border: "1px solid var(--border-color)", padding: "10px", color: "var(--text-primary)", fontSize: "0.8rem", fontFamily: "monospace", outline: "none" }} disabled={formStatus === "submitting"} />
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label style={{ fontSize: "0.7rem", color: "var(--text-secondary)", textTransform: "uppercase" }}>PAYLOAD [MESSAGE]</label>
                  <textarea name="message" required rows={4} placeholder="Transmit data..." style={{ background: "var(--bg-color)", border: "1px solid var(--border-color)", padding: "10px", color: "var(--text-primary)", fontSize: "0.8rem", fontFamily: "monospace", outline: "none", resize: "vertical" }} disabled={formStatus === "submitting"}></textarea>
                </div>

                <button
                  type="submit"
                  disabled={formStatus === "submitting" || formStatus === "success"}
                  className={formStatus === "idle" ? "glitch-hover" : ""}
                  style={{
                    background: formStatus === "success" ? "#10b981" : formStatus === "error" ? "#ef4444" : formStatus === "draft" ? "#d97706" : "var(--accent-retro)",
                    color: formStatus === "idle" ? "var(--bg-color)" : "#fff",
                    border: "none",
                    padding: "12px",
                    fontSize: "0.8rem",
                    fontWeight: "bold",
                    textTransform: "uppercase",
                    cursor: formStatus === "idle" ? "pointer" : "default",
                    marginTop: "8px",
                    transition: "all 0.3s ease",
                  }}
                >
                  {formStatus === "idle" && "EXECUTE TRANSMISSION"}
                  {formStatus === "submitting" && "[ TRANSMITTING... ]"}
                  {formStatus === "success" && "[ PAYLOAD DELIVERED ]"}
                  {formStatus === "error" && "[ TRANSMISSION FAILED ]"}
                  {formStatus === "draft" && "[ EMAIL DRAFT READY ]"}
                </button>
                {formStatus === "draft" && (
                  <p role="status" style={{ color: "var(--text-secondary)", fontSize: "0.75rem", margin: 0 }}>
                    Your email app should open with a prefilled draft. Review and send it there.
                  </p>
                )}
                {formStatus === "error" && (
                  <p role="alert" style={{ color: "#ef4444", fontSize: "0.75rem", margin: 0 }}>
                    The message could not be sent. Check the Formspree form ID and try again.
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer style={{ borderTop: "2px solid var(--accent-retro)", marginTop: "80px", paddingTop: "50px", paddingBottom: "50px", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: "40px" }} className="font-mono">
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%", maxWidth: "600px" }}>
            <div style={{ fontSize: "0.65rem", color: "var(--accent-retro)", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "2px", marginBottom: "10px", width: "100%", textAlign: "left", borderLeft: "2px solid var(--accent-retro)", paddingLeft: "8px" }}>
              // LINK_ROUTING_TABLE
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "10px", width: "100%" }}>
              {footerLinks.map((l) => (
                <a key={l.key} href={l.href} target="_blank" rel="noopener noreferrer" className="glitch-hover" style={footerLinkStyle}>[ {l.label} ]</a>
              ))}
            </div>
          </div>

          <div style={{ border: "1px dashed var(--accent-retro)", background: "rgba(250, 84, 28, 0.02)", width: "100%", maxWidth: "600px", padding: "32px 24px", position: "relative", textAlign: "center", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: "-1px", left: "-1px", width: "12px", height: "12px", borderTop: "2px solid var(--text-primary)", borderLeft: "2px solid var(--text-primary)" }}></div>
            <div style={{ position: "absolute", bottom: "-1px", right: "-1px", width: "12px", height: "12px", borderBottom: "2px solid var(--text-primary)", borderRight: "2px solid var(--text-primary)" }}></div>

            <pre style={{ fontFamily: "monospace", fontSize: "clamp(0.3rem, 1vw, 0.6rem)", color: "var(--text-secondary)", lineHeight: "1.1", textAlign: "left", marginBottom: "24px", marginTop: "8px", fontWeight: "bold", whiteSpace: "pre", maxWidth: "100%", overflowX: "auto", paddingBottom: "10px" }}>
              {c.footer.banner}
            </pre>
            <p style={{ color: "var(--accent-retro)", fontSize: "0.65rem", margin: "0 0 8px 0", letterSpacing: "4px", textTransform: "uppercase", fontWeight: "bold" }}>{c.footer.shutdownLabel}</p>
            <h2 style={{ fontSize: "1.8rem", fontWeight: "900", letterSpacing: "6px", margin: "0 0 12px 0", background: "linear-gradient(to right, #ff4d4d, #f97316, #9b51e0)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", textTransform: "uppercase" }}>{c.footer.endTitle}</h2>
            <div style={{ width: "80px", height: "2px", background: "linear-gradient(to right, transparent, var(--accent-retro), transparent)", margin: "16px auto" }}></div>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.7rem", margin: 0, letterSpacing: "2px", textTransform: "uppercase" }}>{c.footer.tagline}</p>
          </div>
        </footer>

        {(c.footer.badgeLeft || c.footer.badgeRight) && (
          <div className="footer-badge" style={{ position: "relative", zIndex: 10, paddingBottom: "24px", textAlign: "center", width: "100%", display: "flex", justifyContent: "center" }}>
            <div style={{ background: "var(--accent-retro)", color: "var(--bg-color)", display: "inline-flex", alignItems: "center", fontSize: "0.65rem", fontFamily: "monospace", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1px" }}>
              <span style={{ background: "rgba(0, 0, 0, 0.12)", padding: "6px 12px" }}>{c.footer.badgeLeft}</span>
              <span style={{ background: "var(--surface)", color: "var(--accent-retro)", padding: "5px 12px", border: "1px solid var(--accent-retro)" }}>{c.footer.badgeRight}</span>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
