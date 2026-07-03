import Link from "next/link"
import { services } from "@/lib/data"

export default function ServicesPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 pb-24 pt-36">
      <p className="text-center text-[11px] uppercase tracking-[0.25em] text-muted">What we offer</p>
      <h1 className="mt-3 text-center font-display text-4xl text-ink">Services</h1>
      <div className="mx-auto mt-14 max-w-2xl">
        {services.map((s, i) => (
          <div key={s.id} className={`flex items-center justify-between gap-6 py-6 ${i > 0 ? "border-t border-ink/[0.06]" : ""}`}>
            <div>
              <p className="font-display text-xl text-ink">{s.name}</p>
              <p className="mt-1 text-[12px] text-muted">{s.duration} min</p>
            </div>
            <div className="flex items-center gap-6">
              <p className="font-display text-lg text-ink">${s.price.toFixed(2)}</p>
              <Link href={`/book?service=${s.id}`} className="rounded-full bg-ink px-5 py-2 text-[10px] uppercase tracking-[0.2em] text-white transition hover:bg-goldmuted">
                Book
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
