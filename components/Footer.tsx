import Link from "next/link"
import { shop } from "@/lib/data"

export default function Footer() {
  return (
    <footer className="bg-panel">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-3">
        <div>
          <p className="font-display text-sm uppercase tracking-[0.2em] text-ink">Union Haus Barbershop</p>
          <p className="mt-4 text-[13px] leading-relaxed text-muted">A bright, modern barbershop in Los Angeles. Sharp cuts, unhurried.</p>
        </div>
        <div>
          <p className="font-display text-[13px] italic text-ink">Visit</p>
          <p className="mt-3 text-[13px] text-muted">{shop.address}</p>
          <Link href="/book" className="mt-4 inline-block rounded-full bg-ink px-5 py-2 text-[10px] uppercase tracking-[0.2em] text-white transition hover:bg-goldmuted">
            Book Appointment
          </Link>
        </div>
        <div>
          <p className="font-display text-[13px] italic text-ink">Hours</p>
          <ul className="mt-3 space-y-1.5 text-[13px] text-muted">
            {shop.hours.map(h => (
              <li key={h.day} className="flex justify-between gap-4">
                <span>{h.day}</span><span>{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="px-6 py-6 text-center text-[11px] text-ink/30">
        © {shop.name}. {shop.city}.
      </div>
    </footer>
  )
}
