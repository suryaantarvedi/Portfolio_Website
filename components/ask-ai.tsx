"use client"

import React, { useEffect, useRef, useState } from "react"

type Result =
  | { kind: "idle" }
  | { kind: "loading"; query: string }
  | { kind: "answer"; query: string; answer: string; source: string }
  | { kind: "error"; query: string; status: string; fallback: string }

const CHIPS: { label: string; query: string }[] = [
  { label: "SKILLS", query: "What are your skills?" },
  { label: "LEARNING_NOW", query: "What are you learning now?" },
  { label: "LOOKING_FOR", query: "What roles are you looking for?" },
]

const ERRORS: Record<string, string> = {
  OFFLINE: "Assistant is offline right now. Please try again later.",
  DAILY_LIMIT: "Daily question limit reached. Please try again tomorrow.",
}
const FALLBACK = "See RESUME or CONTACT"

export function AskAI({ onBack }: { onBack: () => void }) {
  const [input, setInput] = useState("")
  const [result, setResult] = useState<Result>({ kind: "idle" })
  const [typed, setTyped] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)
  const busy = result.kind === "loading"

  // typewriter effect for the answer
  useEffect(() => {
    if (result.kind !== "answer") return
    setTyped("")
    let i = 0
    const id = setInterval(() => {
      i += 2
      setTyped(result.answer.slice(0, i))
      if (i >= result.answer.length) clearInterval(id)
    }, 16)
    return () => clearInterval(id)
  }, [result])

  async function ask(raw: string) {
    const query = raw.trim()
    if (!query || busy) return
    setInput("")
    setResult({ kind: "loading", query })
    try {
      const res = await fetch("/api/chat/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        const code = data?.error === "DAILY_LIMIT" ? "DAILY_LIMIT" : "OFFLINE"
        setResult({ kind: "error", query, status: ERRORS[code], fallback: FALLBACK })
        return
      }
      if (!data.answer) {
        setResult({
          kind: "answer",
          query,
          answer: "I don't have that in my notes yet. Please check my resume or email me.",
          source: "contact",
        })
        return
      }
      setResult({ kind: "answer", query, answer: data.answer, source: data.source ?? "resume" })
    } catch {
      setResult({ kind: "error", query, status: ERRORS.OFFLINE, fallback: FALLBACK })
    }
  }

  const q = result.kind === "idle" ? null : result.query

  return (
    <div className="profile-panel ask-panel font-mono">
      <div className="profile-line">{"{"}</div>
      {q === null ? (
        <div className="profile-line profile-entry">
          <span className="profile-key">"query"</span>
          <span className="profile-colon">: </span>
          <span className="profile-val">"Ask me anything below, or pick a topic."</span>
        </div>
      ) : (
        <>
          <div className="profile-line profile-entry">
            <span className="profile-key">"query"</span>
            <span className="profile-colon">: </span>
            <span className="profile-val">"{q}"</span>
          </div>
          {result.kind === "loading" && (
            <div className="profile-line profile-entry">
              <span className="profile-key">"answer"</span>
              <span className="profile-colon">: </span>
              <span className="profile-val-accent ask-blink">"thinking..."</span>
            </div>
          )}
          {result.kind === "answer" && (
            <>
              <div className="profile-line profile-entry">
                <span className="profile-key">"answer"</span>
                <span className="profile-colon">: </span>
                <span className="profile-val ask-answer">"{typed}"</span>
              </div>
              <div className="profile-line profile-entry">
                <span className="profile-key">"source"</span>
                <span className="profile-colon">: </span>
                <span className="profile-val-accent">"{result.source}"</span>
              </div>
            </>
          )}
          {result.kind === "error" && (
            <>
              <div className="profile-line profile-entry">
                <span className="profile-key">"status"</span>
                <span className="profile-colon">: </span>
                <span className="profile-val-accent ask-answer">"{result.status}"</span>
              </div>
              <div className="profile-line profile-entry">
                <span className="profile-key">"fallback"</span>
                <span className="profile-colon">: </span>
                <span className="profile-val">"{result.fallback}"</span>
              </div>
            </>
          )}
        </>
      )}
      <div className="profile-line">{"}"}</div>

      <div className="ask-chips">
        {CHIPS.map((c) => (
          <button key={c.label} type="button" className="profile-tag ask-chip" disabled={busy} onClick={() => ask(c.query)}>
            {c.label}
          </button>
        ))}
      </div>

      <form
        className="ask-form"
        onSubmit={(e) => {
          e.preventDefault()
          ask(input)
        }}
      >
        <span className="ask-prompt">$</span>
        <input
          ref={inputRef}
          className="ask-input"
          value={input}
          maxLength={300}
          placeholder="ask anything about Surya"
          aria-label="Ask a question about Surya"
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className="ask-send" disabled={busy || !input.trim()}>SEND</button>
      </form>

      <button type="button" className="ask-back" onClick={onBack}>[ BACK_TO_PROFILE ]</button>
    </div>
  )
}
