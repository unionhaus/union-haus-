import Link from "next/link"
import { notFound } from "next/navigation"
import { barbers, services, shop } from "@/lib/data"

export function generateStaticParams() {
  return barbers.map(b => ({ slug: b.slug }))
}

export default function BarberPage({ params }: { params: { slug: string } }) {
  const barber = barbers.find(b => b.slug === params.slug)
  if (!barber) notFound()
  const barberServices = services.filter(s => barber.serviceIds.includes(s.id))

  return (
    <section className="mx-auto max-w-3xl px-6 pb-24 pt-36">
      <Link href="/barbers" className="text-[11px] uppercase tracking-[0.2em] text-muted hover:text-ink">← All barbers</Link>
      <div className="mt-8 flex items-start justify-between gap-6">
        <div>
          <h1 className="font-display text-4xl text-ink">{barber.name}</h1>
          <p className="mt-2 text-[13px] uppercase tracking-[0.1em] text-muted">{barber.title} · {barber.specialty}</p>
        </div>
        <p className="whitespace-nowrap text-[13px] text-ink">★ {barber.rating} · {barber.reviews} reviews</p>
      </div>
      <p className="mt-4 text-[13px] text-muted">{barber.chair} · {shop.address}</p>
      <div className="mt-12">
        {barberServices.map((s, i) => (
          <div key={s.id} className={`flex items-center justify-between gap-6 py-5 ${i > 0 ? "border-t border-ink/[0.06]" : ""}`}>
            <div>
              <p className="font-display text-lg text-ink">{s.name}</p>
              <p className="mt-1 text-[12px] text-muted">{s.duration} min</p>
            </div>
            <div className="flex items-center gap-5">
              <p className="text-ink">${s.price.toFixed(2)}</p>
              <Link href={`/book?barber=${barber.slug}&service=${s.id}`}
                className="rounded-full bg-ink px-5 py-2 text-[10px] uppercase tracking-[0.2em] text-white transition hover:bg-goldmuted">
                Book
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
