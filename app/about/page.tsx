import Link from "next/link"

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 pb-24 pt-36">
      <p className="text-[11px] uppercase tracking-[0.25em] text-muted">Our story</p>
      <h1 className="mt-3 font-display text-4xl text-ink">The journey to Union Haus</h1>
      <p className="mt-8 text-[15px] leading-relaxed text-muted">
        Union Haus started with a simple idea: the barbershop should feel as good as the cut. We built a space that&apos;s bright, calm and unhurried — and filled it with barbers who treat every chair like their own business.
      </p>
      <p className="mt-5 text-[15px] leading-relaxed text-muted">
        Walk in, recline, put on your show. We&apos;ll handle the rest.
      </p>
      <div className="mt-10 grid grid-cols-2 gap-3">
        <div className="aspect-[3/4] rounded-2xl bg-card" />
        <div className="mt-8 aspect-[3/4] rounded-2xl bg-card" />
      </div>
      <Link href="/barbers" className="mt-10 inline-block text-[11px] uppercase tracking-[0.2em] text-ink underline underline-offset-4">
        Meet the team
      </Link>
    </section>
  )
}
