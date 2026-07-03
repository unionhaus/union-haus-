import { shop } from "@/lib/data"

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 pb-24 pt-36">
      <p className="text-[11px] uppercase tracking-[0.25em] text-muted">Get in touch</p>
      <h1 className="mt-3 font-display text-4xl text-ink">Contact</h1>
      <div className="mt-12 grid gap-10 sm:grid-cols-2">
        <div>
          <p className="font-display text-[13px] italic text-ink">Visit</p>
          <p className="mt-3 text-[14px] text-muted">{shop.address}</p>
        </div>
        <div>
          <p className="font-display text-[13px] italic text-ink">Reach us</p>
          <p className="mt-3 text-[14px] text-muted">{shop.phone}</p>
          <p className="mt-1 text-[14px] text-muted">{shop.email}</p>
          <p className="mt-1 text-[14px] text-muted">{shop.instagram}</p>
        </div>
        <div className="sm:col-span-2">
          <p className="font-display text-[13px] italic text-ink">Hours</p>
          <ul className="mt-3 space-y-1.5 text-[14px] text-muted">
            {shop.hours.map(h => (
              <li key={h.day} className="flex justify-between gap-4 sm:max-w-xs">
                <span>{h.day}</span><span>{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
