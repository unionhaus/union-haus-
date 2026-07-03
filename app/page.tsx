import Link from "next/link"
import { services, difference, testimonials, barbers } from "@/lib/data"
import HeroQuotes from "@/components/HeroQuotes"

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="hero-photo">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 60% 40%, #2a2420 0%, #100e0c 50%, #070504 100%)" }} />
        <div className="hero-overlay" />

        <HeroQuotes />

        <div className="absolute bottom-32 right-8 text-right md:bottom-40 md:right-16">
          <h1 className="font-display text-4xl uppercase leading-tight text-white md:text-5xl lg:text-6xl">
            THE CHAIR<br />IS YOURS
          </h1>
          <Link href="/book" className="mt-6 inline-block rounded-full border border-white/60 px-8 py-3 text-[11px] uppercase tracking-[0.25em] text-white transition hover:bg-white hover:text-ink">
            Book Now
          </Link>
        </div>

        <div className="stat-bar absolute bottom-0 left-0 right-0 flex items-center justify-around px-8 py-5">
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">4 Master Barbers</p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">7471 Melrose Ave, LA</p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">Book in 30 seconds</p>
        </div>
      </section>

      {/* ── BARBERS ── */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10 flex items-center justify-between">
            <h2 className="text-[11px] uppercase tracking-[0.25em] text-ink/40">Meet the barbers</h2>
            <Link href="/barbers" className="text-[11px] uppercase tracking-[0.2em] text-ink/40 transition hover:text-ink">View all →</Link>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-4 md:overflow-visible md:pb-0">
            {barbers.map((b, i) => (
              <Link key={b.slug} href={`/barbers/${b.slug}`} className="group w-48 flex-shrink-0 md:w-auto">
                <div className="relative overflow-hidden bg-ink" style={{ borderRadius: "999px", aspectRatio: "3/4" }}>
                  <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 40% 30%, #3a3028 0%, #1a1410 60%, #0a0806 100%)", opacity: 1 - i * 0.04 }} />
                  <div className="absolute bottom-0 left-0 right-0 p-5 text-center">
                    <p className="font-display text-base leading-tight text-white group-hover:text-accent">
                      {b.name.split(" ")[0]}<br />{b.name.split(" ").slice(1).join(" ")}
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.1em] text-white/45">{b.specialty}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="bg-card py-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-[11px] uppercase tracking-[0.25em] text-muted">What we offer</p>
          <h2 className="mt-3 text-center font-display text-3xl text-ink">Services</h2>
          <div className="mx-auto mt-12 max-w-2xl">
            {services.map((s, i) => (
              <div key={s.id} className={`flex items-center justify-between gap-6 py-5 ${i > 0 ? "border-t border-ink/[0.06]" : ""}`}>
                <div>
                  <p className="font-display text-xl text-ink">{s.name}</p>
                  <p className="mt-0.5 text-[12px] text-muted">{s.duration} min</p>
                </div>
                <div className="flex items-center gap-6">
                  <p className="font-display text-lg text-ink">${s.price.toFixed(2)}</p>
                  <Link href={`/book?service=${s.id}`} className="rounded-full bg-white px-5 py-2 text-[10px] uppercase tracking-[0.2em] text-ink transition hover:bg-ink hover:text-white">
                    Book
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── UNION HAUS DIFFERENCE ── */}
      <section className="damask-bg overflow-hidden bg-panel py-20">
        <div className="mx-auto max-w-3xl px-6">
          <div className="rounded-2xl bg-white/65 p-10 md:p-14">
            <p className="text-center text-[11px] uppercase tracking-[0.25em] text-muted">Why Union Haus</p>
            <h2 className="mt-3 text-center font-display text-3xl text-ink">
              The Union Haus <em className="italic text-goldmuted">difference</em>
            </h2>
            <div className="mt-12 grid gap-10 sm:grid-cols-2">
              {difference.map(d => (
                <div key={d.num}>
                  <p className="text-[13px] tracking-[0.1em] text-accent">{d.num} — {d.label}</p>
                  <p className="mt-2 font-display text-lg text-ink">{d.title}</p>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">{d.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-[11px] uppercase tracking-[0.25em] text-muted">Kind words</p>
          <h2 className="mt-3 text-center font-display text-3xl text-ink">Loved by the regulars</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map(t => (
              <div key={t.author} className="rounded-xl bg-panel p-6">
                <p className="text-ink">★★★★★</p>
                <p className="mt-3 text-[13px] leading-relaxed text-muted">&ldquo;{t.quote}&rdquo;</p>
                <p className="mt-4 text-[11px] uppercase tracking-[0.1em] text-ink/30">{t.author} · {t.when}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-ink py-24">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <h2 className="font-display text-4xl text-white">Ready when you are.</h2>
          <p className="mt-4 text-[13px] text-white/50">Pick your barber, your service, and a time that works. Booking takes thirty seconds.</p>
          <Link href="/book" className="mt-8 inline-block rounded-full border border-white/40 px-10 py-3 text-[11px] uppercase tracking-[0.25em] text-white transition hover:bg-white hover:text-ink">
            Book Your Appointment
          </Link>
        </div>
      </section>
    </>
  )
}
