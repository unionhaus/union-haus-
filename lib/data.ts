export const shop = {
  name:      "Union Haus Barbershop",
  tagline:   "A calmer kind of barbershop",
  city:      "Los Angeles",
  address:   "7471 Melrose Ave, Los Angeles, CA 90046",
  email:     "info@unionhaus.com",
  phone:     "+1 (323) 000-0000",
  instagram: "@unionhausbarbershop",
  hours: [
    { day: "Monday",   time: "11:00 AM – 8:00 PM" },
    { day: "Tue – Fri", time: "10:30 AM – 8:30 PM" },
    { day: "Saturday", time: "10:00 AM – 8:30 PM" },
    { day: "Sunday",   time: "11:00 AM – 6:00 PM" },
  ],
}

export type Service = { id: string; name: string; duration: number; price: number }

export const services: Service[] = [
  { id: "haircut",      name: "Haircut",           duration: 45,  price: 65  },
  { id: "lineup",       name: "Line Up",            duration: 30,  price: 40  },
  { id: "haircut-beard",name: "Haircut & Beard",    duration: 60,  price: 75  },
  { id: "beard",        name: "Beard Maintenance",  duration: 30,  price: 40  },
  { id: "house-call",   name: "House Call",         duration: 150, price: 250 },
]

export type Barber = {
  slug: string; name: string; title: string; specialty: string
  chair: string; rating: number; reviews: number; recommended: boolean; serviceIds: string[]
}

export const barbers: Barber[] = [
  { slug: "amani", name: "Amani Jackson Brown", title: "Master Barber",  specialty: "Fades & Beards",  chair: "Chair 1", rating: 4.9, reviews: 74,  recommended: true, serviceIds: ["haircut-beard","haircut","lineup","beard","house-call"] },
  { slug: "dre",   name: "Andre Cole",          title: "Senior Barber",  specialty: "Beards",          chair: "Chair 2", rating: 4.8, reviews: 287, recommended: true, serviceIds: ["haircut-beard","haircut","lineup","beard"] },
  { slug: "tony",  name: "Tony Vega",           title: "Barber",         specialty: "All-rounder",     chair: "Chair 3", rating: 4.7, reviews: 198, recommended: true, serviceIds: ["haircut-beard","haircut","lineup","beard"] },
  { slug: "sam",   name: "Sam Ruiz",            title: "Barber",         specialty: "Straight razor",  chair: "Chair 4", rating: 4.9, reviews: 156, recommended: true, serviceIds: ["haircut-beard","haircut","lineup","beard"] },
]

export const testimonials = [
  { quote: "Amani is the only one I trust with a fade. Sharp every single time, and never a long wait.",              author: "Marcus T.", when: "2 days ago"  },
  { quote: "Dre shaped my beard exactly how I asked. The hot towel finish is worth it on its own.",                   author: "Kevin R.",  when: "5 days ago"  },
  { quote: "Booked a walk-in on my lunch break and was out in 25 minutes looking fresh. Tony is quick and clean.",    author: "Luis R.",   when: "1 week ago"  },
]

export const difference = [
  { num: "01", label: "Craft",     title: "Master barbers only",      desc: "Every chair is run by a vetted master barber. Book the same hands, every visit." },
  { num: "02", label: "Comfort",   title: "Sit back and stream",      desc: "Netflix at every chair and a drink in hand. A trim that doubles as downtime."    },
  { num: "03", label: "Precision", title: "Clean lines, sharp fades", desc: "Hot-towel finishes and detail work held to one standard: exact."                 },
  { num: "04", label: "Space",     title: "A calmer kind of shop",    desc: "Bright, spotless, unhurried. Less waiting room, more retreat."                   },
]
