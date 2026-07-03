import BookingFlow from "@/components/BookingFlow"

export default function BookPage({ searchParams }: { searchParams: { barber?: string; service?: string } }) {
  return (
    <section className="mx-auto max-w-2xl px-6 pb-24 pt-36">
      <p className="text-[11px] uppercase tracking-[0.25em] text-muted">Book Appointment</p>
      <h1 className="mt-3 font-display text-4xl text-ink">Ready when you are</h1>
      <p className="mt-4 text-[14px] text-muted">Pick your barber, your service, and a time that works.</p>
      <div className="mt-14">
        <BookingFlow initialBarber={searchParams.barber} initialService={searchParams.service} />
      </div>
    </section>
  )
}
