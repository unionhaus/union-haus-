"use client"

import { useState } from "react"
import { barbers, services, shop } from "@/lib/data"

type Step = 1 | 2 | 3 | 4
const times = ["10:00 AM","11:00 AM","12:00 PM","1:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM"]

export default function BookingFlow({ initialBarber, initialService }: { initialBarber?: string; initialService?: string }) {
  const [step, setStep]         = useState<Step>(1)
  const [barberSlug, setBarber] = useState(initialBarber ?? "")
  const [serviceId, setService] = useState(initialService ?? "")
  const [time, setTime]         = useState("")
  const [name, setName]         = useState("")
  const [phone, setPhone]       = useState("")
  const [done, setDone]         = useState(false)

  const barber  = barbers.find(b => b.slug === barberSlug)
  const service = services.find(s => s.id === serviceId)
  const avail   = barber ? services.filter(s => barber.serviceIds.includes(s.id)) : services

  const next = () => setStep(s => (s < 4 ? (s + 1) as Step : s))
  const back = () => setStep(s => (s > 1 ? (s - 1) as Step : s))

  if (done) return (
    <div className="rounded-2xl bg-panel p-10 text-center">
      <p className="font-display text-2xl text-ink">You&apos;re booked, {name.split(" ")[0] || "there"}.</p>
      <p className="mt-3 text-[13px] text-muted">{service?.name} with {barber?.name} at {time}.</p>
      <p className="mt-1 text-[12px] text-ink/30">{shop.address}</p>
    </div>
  )

  return (
    <div>
      {/* progress */}
      <div className="mb-10 flex gap-2">
        {[1,2,3,4].map(n => <div key={n} className={`h-[2px] flex-1 rounded-full transition-all ${n <= step ? "bg-ink" : "bg-ink/10"}`} />)}
      </div>

      {step === 1 && (
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted">Step 1 of 4</p>
          <h2 className="mt-2 font-display text-2xl text-ink">Pick a barber</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {barbers.map(b => (
              <button key={b.slug} onClick={() => { setBarber(b.slug); next() }}
                className={`rounded-xl p-5 text-left transition ${barberSlug === b.slug ? "bg-ink" : "bg-panel hover:bg-card"}`}>
                <p className={`font-display text-lg ${barberSlug === b.slug ? "text-white" : "text-ink"}`}>{b.name}</p>
                <p className={`mt-1 text-[12px] ${barberSlug === b.slug ? "text-white/60" : "text-muted"}`}>{b.title} · {b.specialty}</p>
                <p className={`mt-2 text-[12px] ${barberSlug === b.slug ? "text-white/80" : "text-ink"}`}>★ {b.rating}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted">Step 2 of 4</p>
          <h2 className="mt-2 font-display text-2xl text-ink">Choose a service</h2>
          <div className="mt-8 space-y-2">
            {avail.map(s => (
              <button key={s.id} onClick={() => { setService(s.id); next() }}
                className={`flex w-full items-center justify-between rounded-xl px-5 py-4 text-left transition ${serviceId === s.id ? "bg-ink" : "bg-panel hover:bg-card"}`}>
                <div>
                  <p className={`font-display text-lg ${serviceId === s.id ? "text-white" : "text-ink"}`}>{s.name}</p>
                  <p className={`mt-0.5 text-[12px] ${serviceId === s.id ? "text-white/60" : "text-muted"}`}>{s.duration} min</p>
                </div>
                <p className={serviceId === s.id ? "text-white" : "text-ink"}>${s.price.toFixed(2)}</p>
              </button>
            ))}
          </div>
          <button onClick={back} className="mt-8 text-[11px] uppercase tracking-[0.2em] text-muted hover:text-ink">← Back</button>
        </div>
      )}

      {step === 3 && (
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted">Step 3 of 4</p>
          <h2 className="mt-2 font-display text-2xl text-ink">Pick a time</h2>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {times.map(t => (
              <button key={t} onClick={() => { setTime(t); next() }}
                className={`rounded-xl py-3 text-[13px] transition ${time === t ? "bg-ink text-white" : "bg-panel text-ink hover:bg-card"}`}>
                {t}
              </button>
            ))}
          </div>
          <button onClick={back} className="mt-8 text-[11px] uppercase tracking-[0.2em] text-muted hover:text-ink">← Back</button>
        </div>
      )}

      {step === 4 && (
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted">Step 4 of 4</p>
          <h2 className="mt-2 font-display text-2xl text-ink">Your details</h2>
          <div className="mt-6 rounded-xl bg-panel p-5 text-[13px] text-muted">
            <p>{service?.name}</p>
            <p className="mt-1">{barber?.name} · {time}</p>
          </div>
          <div className="mt-8 grid gap-5">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.15em] text-muted">Name</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Your name"
                className="mt-2 w-full rounded-xl bg-panel px-4 py-3 text-[14px] text-ink placeholder:text-ink/25 focus:outline-none focus:ring-1 focus:ring-ink/20" />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.15em] text-muted">Phone</label>
              <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+1 (___) ___-____"
                className="mt-2 w-full rounded-xl bg-panel px-4 py-3 text-[14px] text-ink placeholder:text-ink/25 focus:outline-none focus:ring-1 focus:ring-ink/20" />
            </div>
          </div>
          <div className="mt-10 flex items-center gap-4">
            <button onClick={back} className="text-[11px] uppercase tracking-[0.2em] text-muted hover:text-ink">← Back</button>
            <button disabled={!name || !phone} onClick={() => setDone(true)}
              className="ml-auto rounded-full bg-ink px-8 py-3 text-[11px] uppercase tracking-[0.2em] text-white transition hover:bg-goldmuted disabled:cursor-not-allowed disabled:opacity-30">
              Confirm booking
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
