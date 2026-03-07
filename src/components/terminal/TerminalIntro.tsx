"use client"

import { useEffect, useState, useRef } from "react"

const lines = [
  "Initializing portfolio...",
  "Loading Ashwin Kumar JK profile",
  "Full Stack Developer @ Mindsprint",
  "Stack: Java | Spring Boot | Vue | Node",
  "Experience: Supply Chain Systems",
  "Status: Ready 🚀"
]

export default function TerminalIntro() {

  const [visibleLines, setVisibleLines] = useState<string[]>([])
  const hasRun = useRef(false)

  useEffect(() => {

    if (hasRun.current) return
    hasRun.current = true

    lines.forEach((line, index) => {
      setTimeout(() => {
        setVisibleLines(prev => [...prev, line])
      }, index * 900)
    })

  }, [])

  return (

    <div className="bg-black text-green-400 p-6 rounded-xl font-mono w-full max-w-3xl">

      {visibleLines.map((line, i) => (
        <p key={i}>$ {line}</p>
      ))}

    </div>

  )
}