import Link from "next/link"
import { barbers, shop } from "@/lib/data"

export default function BarbersPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-24 pt-36">
      <p className="text-[11px] uppercase tracking-[0.25em] text-muted">The team · {shop.city}</p>
      <h1 className="mt-3 font-display text-4xl text-ink">Meet the barbers</h1>
      <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-muted">{shop.address}.</p>
      <div className="mt-14 grid gap-6 sm:grid-cols-2">
        {barbers.map(b => (
          <Link key={b.slug} href={`/barbers/${b.slug}`}
            className="group rounded-2xl bg-panel p-6 transition hover:bg-card">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-display text-xl text-ink group-hover:text-goldmuted">{b.name}</p>
                <p className="mt-1 text-[12px] uppercase tracking-[0.1em] text-muted">{b.title} · {b.specialty}</p>
              </div>
              <p className="whitespace-nowrap text-[12px] text-ink">★ {b.rating}</p>
            </div>
            <p className="mt-4 text-[12px] text-ink/40">{b.reviews} reviews · {b.chair}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
