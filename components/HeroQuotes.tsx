"use client"

import { useState, useEffect } from "react"

const quotes = [
  { text: "Not every place is meant to be found by everyone.", sub: "Union Haus, Melrose Ave" },
  { text: "Off Melrose. Away from the noise.",                 sub: "7471 Melrose Ave, Los Angeles" },
  { text: "The finest cut in Los Angeles — every time, every chair.", sub: "Union Haus Barbershop" },
]

export default function HeroQuotes() {
  const [current, setCurrent] = useState(0)
  const [visible, setVisible]  = useState(true)

  useEffect(() => {
    const id = setInterval(() => {
      setVisible(false)
      setTimeout(() => { setCurrent(c => (c + 1) % quotes.length); setVisible(true) }, 500)
    }, 3500)
    return () => clearInterval(id)
  }, [])

  const goTo = (i: number) => {
    setVisible(false)
    setTimeout(() => { setCurrent(i); setVisible(true) }, 300)
  }

  return (
    <div className="absolute left-8 top-1/3 max-w-[220px] -translate-y-1/2 md:left-16">
      <div style={{ transition: "opacity 0.5s ease", opacity: visible ? 1 : 0 }}>
        <p className="text-[11px] uppercase leading-relaxed tracking-[0.15em] text-white/55">
          &ldquo;{quotes[current].text}&rdquo;
        </p>
        <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-white/25">
          {quotes[current].sub}
        </p>
      </div>
      <div className="mt-5 flex gap-2">
        {quotes.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Quote ${i + 1}`}
            style={{
              height: "1px",
              width: i === current ? "20px" : "10px",
              background: i === current ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.2)",
              transition: "all 0.3s ease",
              border: "none",
              padding: 0,
              cursor: "pointer",
            }}
          />
        ))}
      </div>
    </div>
  )
}
