import Image from "next/image";
import MapLoader from "@/components/MapLoader";
import {
  Phone,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Wrench,
  Droplets,
  Star,
  Zap,
  ThumbsUp,
  Award,
  MapPin,
  ChevronRight,
  Quote,
} from "lucide-react";

/* ─── DATA ─────────────────────────────────────── */
const services = [
  {
    icon: Wrench,
    title: "Service Plumbing",
    desc: "From routine maintenance to complex repairs — we keep your pipes flowing perfectly and your home protected.",
    img: "/images/service_plumbing.png",
    badge: "Most Popular",
    color: "from-brand-600 to-brand-800",
  },
  {
    icon: Droplets,
    title: "Drain Cleaning",
    desc: "Fast, thorough drain clearing for sinks, showers, tubs, and main sewer lines using professional equipment.",
    img: "/images/service_drain.png",
    badge: "Fast Response",
    color: "from-sky-500 to-sky-700",
  },
  {
    icon: Zap,
    title: "Water Heater Services",
    desc: "Installation, repair, and maintenance for tank and tankless water heaters — all makes and models.",
    img: "/images/service_waterheater.png",
    badge: "Same Day",
    color: "from-amber-500 to-amber-700",
  },
  {
    icon: Wrench,
    title: "Toilet & Faucet Repair",
    desc: "Fixing running toilets, leaky faucets, worn seals, and upgrading bathroom fixtures to modern standards.",
    img: "/images/service_toilet.png",
    badge: "Quick Fix",
    color: "from-violet-500 to-violet-700",
  },
  {
    icon: Droplets,
    title: "Leak Detection & Repair",
    desc: "Don't let small leaks become costly disasters. We locate hidden leaks fast and fix them right the first time.",
    img: "/images/service_leak.png",
    badge: "Emergency",
    color: "from-rose-500 to-rose-700",
  },
  {
    icon: Wrench,
    title: "Garbage Disposal",
    desc: "Repairing jammed disposals or installing new high-performance units in your kitchen quickly and cleanly.",
    img: "/images/service_disposal.png",
    badge: "Same Day",
    color: "from-teal-500 to-teal-700",
  },
];

const stats = [
  { value: "500+", label: "Jobs Completed" },
  { value: "5★", label: "Avg. Rating" },
  { value: "24/7", label: "Emergency" },
  { value: "1hr", label: "Response Time" },
];

const trustBadges = [
  { icon: ShieldCheck, label: "Licensed & Insured" },
  { icon: Star, label: "5-Star Rated on Nextdoor" },
  { icon: CheckCircle2, label: "Nextdoor Verified Neighbor" },
  { icon: Clock, label: "Same-Day Service Available" },
  { icon: ThumbsUp, label: "500+ Happy Customers" },
  { icon: Award, label: "100% Satisfaction Guarantee" },
  { icon: Phone, label: "(561) 467-8277" },
  { icon: MapPin, label: "Serving All of Broward County" },
];

const whyUs = [
  { icon: ShieldCheck, title: "Licensed & Insured", desc: "Fully licensed plumber — every job done to code and covered." },
  { icon: Clock, title: "Fast Response Times", desc: "Same-day service and true 24/7 emergency availability." },
  { icon: ThumbsUp, title: "Upfront Pricing", desc: "No surprises. Transparent quotes before any work starts." },
  { icon: Award, title: "100% Satisfaction", desc: "We don't leave until you're completely happy with the result." },
  { icon: MapPin, title: "Truly Local", desc: "A real North Lauderdale neighbor — not a franchise operation." },
  { icon: CheckCircle2, title: "Nextdoor Verified", desc: "Trusted and recommended by your local Nextdoor community." },
];

const testimonials = [
  { text: "Mike came out the same day and fixed my burst pipe within an hour. Super professional, cleaned up after himself, and didn't overcharge. I'll only use Andrews Coastal from now on!", name: "Sarah T.", location: "North Lauderdale", stars: 5 },
  { text: "We had a major clog in our main line that two other plumbers couldn't fix. Mike cleared it fast and explained everything clearly. Absolutely the best plumber I've ever hired.", name: "James R.", location: "Tamarac", stars: 5 },
  { text: "Replaced our aging water heater quickly and efficiently. Mike was on time, professional, and the new unit works flawlessly. Highly recommended for anyone in Broward County.", name: "Linda K.", location: "Margate", stars: 5 },
  { text: "I found Mike through Nextdoor and he lived up to every review. He fixed three different issues in one visit for a fair price. A truly trustworthy local plumber.", name: "Carlos M.", location: "Coral Springs", stars: 5 },
];

const faqs = [
  { q: "Do you offer emergency plumbing services?", a: "Yes! We offer 24/7 emergency services for burst pipes, major leaks, and other urgent plumbing issues. Call us directly at (561) 467-8277 for immediate assistance." },
  { q: "What areas do you serve?", a: "We serve North Lauderdale, Tamarac, Margate, Coral Springs, Pompano Beach, Coconut Creek, Deerfield Beach, Lauderhill, Plantation, Fort Lauderdale, Hollywood, and all surrounding Broward County cities within 50 miles." },
  { q: "How much does a service call cost?", a: "We provide upfront, transparent pricing before any work begins. There are no hidden fees. Minor fixes have a standard service rate while more complex jobs receive a detailed estimate." },
  { q: "How quickly can you respond to a plumbing issue?", a: "We offer same-day service for most calls booked before noon. Emergency situations are prioritized and we aim to be on-site within 1–2 hours." },
  { q: "Are you licensed and insured?", a: "Absolutely. Michael Andrews is a fully licensed and insured plumber, giving you complete peace of mind for every job, large or small." },
  { q: "Do you offer free estimates?", a: "Yes! We offer free estimates for all non-emergency plumbing services. Fill out the form above or call (561) 467-8277 to schedule yours." },
];

// 50-mile radius cities around North Lauderdale (26.2167, -80.2239)
const cities = [
  { city: "North Lauderdale", zip: "33068" },
  { city: "Tamarac", zip: "33321" },
  { city: "Margate", zip: "33063" },
  { city: "Coral Springs", zip: "33065" },
  { city: "Pompano Beach", zip: "33069" },
  { city: "Coconut Creek", zip: "33073" },
  { city: "Deerfield Beach", zip: "33441" },
  { city: "Lauderhill", zip: "33313" },
  { city: "Lauderdale Lakes", zip: "33311" },
  { city: "Lauderdale-by-the-Sea", zip: "33308" },
  { city: "Fort Lauderdale", zip: "33301" },
  { city: "Plantation", zip: "33317" },
  { city: "Davie", zip: "33314" },
  { city: "Hollywood", zip: "33020" },
  { city: "Miramar", zip: "33025" },
  { city: "Pembroke Pines", zip: "33024" },
  { city: "Sunrise", zip: "33323" },
  { city: "Weston", zip: "33326" },
  { city: "Oakland Park", zip: "33334" },
  { city: "Wilton Manors", zip: "33305" },
  { city: "Hallandale Beach", zip: "33009" },
  { city: "Dania Beach", zip: "33004" },
  { city: "Lighthouse Point", zip: "33064" },
  { city: "Boca Raton", zip: "33428" },
  { city: "Delray Beach", zip: "33444" },
  { city: "Boynton Beach", zip: "33426" },
  { city: "West Palm Beach", zip: "33401" },
  { city: "Lake Worth Beach", zip: "33460" },
  { city: "Hialeah", zip: "33010" },
  { city: "Miami Gardens", zip: "33056" },
];

/* ─── PAGE ─────────────────────────────────────── */
export default function Home() {
  return (
    <>
      {/* ====== 1. HERO ====== */}
      <section className="relative min-h-screen flex items-center overflow-hidden" aria-label="Hero">
        <div className="absolute inset-0 z-0">
          <Image src="/images/hero.png" alt="Professional plumber in North Lauderdale" fill priority className="object-cover" />
          <div className="absolute inset-0 bg-brand-950/75" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-950/95 via-brand-950/65 to-brand-950/20" />
          <div className="absolute inset-0 bg-grid-dark opacity-40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-24 grid lg:grid-cols-2 gap-10 xl:gap-16 items-center">
          {/* Left: Copy */}
          <div className="space-y-7">
            <div className="inline-flex items-center gap-2 bg-brand-500/20 border border-brand-400/30 rounded-full px-4 py-1.5 text-brand-300 text-sm font-semibold backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
              North Lauderdale's #1 Local Plumber
            </div>
            <h1 className="font-display font-extrabold text-5xl sm:text-6xl xl:text-7xl text-white leading-[1.05]">
              Fast & Reliable <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-accent-400">
                Plumbing Services
              </span>
            </h1>
            <p className="text-brand-100/80 text-lg sm:text-xl max-w-lg leading-relaxed">
              Hi, I'm <strong className="text-white font-bold">Mike Andrews</strong> — your licensed, local plumber in North Lauderdale. Honest work, fair prices, same-day service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:5614678277" className="btn-white text-base gap-2 shadow-premium">
                <Phone className="w-5 h-5" /> Call (561) 467-8277
              </a>
              <a href="#contact" className="btn-primary text-base gap-2">
                Free Estimate <ArrowRight className="w-5 h-5" />
              </a>
            </div>
            {/* Mini stats */}
            <div className="grid grid-cols-4 gap-3 pt-2">
              {stats.map((s) => (
                <div key={s.label} className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-3 text-center">
                  <div className="font-display font-extrabold text-xl text-white leading-none">{s.value}</div>
                  <div className="text-xs text-brand-300 font-medium mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Lead Form — wider, more square */}
          <div className="w-full">
            <div className="rounded-3xl shadow-premium overflow-hidden border border-white/10">
              <div className="bg-brand-600 px-8 py-6">
                <h2 className="font-display font-extrabold text-2xl text-white">Get a Free Estimate</h2>
                <p className="text-brand-200 text-sm mt-1">Mike responds within minutes — no obligation.</p>
              </div>
              <div className="p-8 space-y-4 bg-white">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="h-name" className="text-sm font-semibold text-neutral-700">First Name</label>
                    <input id="h-name" className="form-input" placeholder="John" />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="h-lname" className="text-sm font-semibold text-neutral-700">Last Name</label>
                    <input id="h-lname" className="form-input" placeholder="Doe" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="h-phone" className="text-sm font-semibold text-neutral-700">Phone Number *</label>
                  <input id="h-phone" type="tel" className="form-input" placeholder="(561) 000-0000" required />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="h-service" className="text-sm font-semibold text-neutral-700">Service Needed</label>
                  <select id="h-service" className="form-input appearance-none">
                    <option value="">Select a service...</option>
                    <option>Service Plumbing</option>
                    <option>Drain Cleaning</option>
                    <option>Water Heater</option>
                    <option>Toilet / Faucet</option>
                    <option>Leak Detection</option>
                    <option>Garbage Disposal</option>
                    <option>Other / Emergency</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="h-desc" className="text-sm font-semibold text-neutral-700">Describe the Issue</label>
                  <textarea id="h-desc" className="form-textarea" placeholder="Tell us what's happening..." />
                </div>
                <button type="submit" className="btn-primary w-full text-base shadow-premium">
                  Send My Request <ArrowRight className="w-5 h-5" />
                </button>
                <p className="text-center text-xs text-neutral-400">🔒 Your info is private. We never share or spam.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====== 2. SOCIAL PROOF / TRUST BADGES ====== */}
      <section aria-label="Trust badges" className="relative overflow-hidden">
        {/* Top gradient band */}
        <div className="bg-gradient-to-r from-brand-700 via-brand-600 to-brand-700 py-5 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: ShieldCheck, title: "Licensed & Insured", sub: "Fully certified plumber" },
                { icon: Star, title: "5-Star Rated", sub: "100+ Nextdoor reviews" },
                { icon: Clock, title: "Same-Day Service", sub: "Available 7 days a week" },
                { icon: ThumbsUp, title: "500+ Jobs Done", sub: "Satisfied homeowners" },
              ].map((b, i) => (
                <div key={i} className="flex items-center gap-3 bg-white/15 border border-white/25 rounded-2xl px-4 py-3">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                    <b.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-display font-bold text-sm leading-tight">{b.title}</div>
                    <div className="text-brand-200 text-xs mt-0.5">{b.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scrolling marquee */}
        <div className="bg-brand-900 py-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_80px,black_calc(100%-80px),transparent)]">
          <div className="flex w-max animate-marquee gap-0">
            {[...trustBadges, ...trustBadges, ...trustBadges].map((b, i) => (
              <div key={i} className="flex items-center gap-2.5 px-8 border-r border-white/10 shrink-0">
                <b.icon className="w-4 h-4 text-brand-400" />
                <span className="text-brand-200 font-semibold text-sm whitespace-nowrap">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== 3. SERVICES ====== */}
      <section id="services" className="section-muted py-28 relative overflow-hidden" aria-label="Services">
        <div className="absolute inset-0 bg-grid pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="eyebrow">What We Do</p>
            <h2 className="section-title">Expert Plumbing Services</h2>
            <p className="section-subtitle mx-auto">No job too big or small. We handle everything from routine maintenance to full emergency repairs across Broward County.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <div key={i} className="group bg-white rounded-3xl overflow-hidden border border-neutral-100 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                {/* Image */}
                <div className="relative h-52 w-full overflow-hidden">
                  <Image src={s.img} alt={s.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className={`absolute inset-0 bg-gradient-to-t ${s.color} opacity-50`} />
                  {/* Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-neutral-800 text-xs font-bold px-3 py-1 rounded-full shadow">{s.badge}</span>
                  </div>
                  {/* Icon overlay */}
                  <div className="absolute bottom-4 right-4 w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center">
                    <s.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                {/* Content */}
                <div className="p-7">
                  <h3 className="font-display font-bold text-xl text-neutral-900 mb-2">{s.title}</h3>
                  <p className="text-neutral-500 text-sm leading-relaxed">{s.desc}</p>
                  <div className="mt-5 flex items-center gap-1.5 text-brand-600 font-semibold text-sm group-hover:gap-3 transition-all duration-200">
                    Learn more <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a href="tel:5614678277" className="btn-primary gap-2 text-base shadow-premium">
              <Phone className="w-5 h-5" /> Call for Any Service
            </a>
          </div>
        </div>
      </section>

      {/* ====== 4. WHY CHOOSE US ====== */}
      <section id="about" className="py-28 relative overflow-hidden bg-brand-900" aria-label="Why choose us">
        <div className="absolute inset-0 bg-grid-dark pointer-events-none" />
        {/* decorative orb */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-brand-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div className="relative">
              <div className="relative h-[580px] rounded-3xl overflow-hidden shadow-premium">
                <Image src="/images/team.png" alt="Mike Andrews, professional plumber" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950/80 via-brand-950/20 to-transparent" />
                {/* Bottom name plate */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4">
                  <div className="font-display font-extrabold text-white text-lg">Michael Andrews</div>
                  <div className="text-brand-300 text-sm">Licensed Plumber · North Lauderdale, FL</div>
                  <div className="flex items-center gap-1 mt-1.5">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />)}
                    <span className="text-xs text-white/70 ml-1">Verified on Nextdoor</span>
                  </div>
                </div>
              </div>
              {/* Floating stat card */}
              <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl p-5 shadow-premium border border-neutral-100 hidden md:block">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-brand-600 flex items-center justify-center shrink-0">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-display font-extrabold text-2xl text-brand-900">500+</div>
                    <div className="text-neutral-500 text-xs font-medium">Happy Customers</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right */}
            <div className="space-y-8">
              <div>
                <p className="text-brand-400 font-bold tracking-widest uppercase text-sm mb-3">Why Mike?</p>
                <h2 className="font-display text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">Your Neighbor, <br/>Your Plumber</h2>
                <p className="text-brand-200/70 text-lg leading-relaxed">Based right here in North Lauderdale, I treat every customer like a neighbor — because you are one. No price gouging, no runaround, just honest plumbing done right.</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {whyUs.map((w, i) => (
                  <div key={i} className="flex items-start gap-4 bg-white/[0.07] border border-white/[0.12] rounded-2xl p-5 hover:bg-white/[0.12] transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-brand-500/30 border border-brand-400/30 flex items-center justify-center shrink-0">
                      <w.icon className="w-5 h-5 text-brand-400" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-white text-sm mb-1">{w.title}</h4>
                      <p className="text-brand-300/70 text-xs leading-relaxed">{w.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <a href="tel:5614678277" className="btn-white gap-2 inline-flex shadow-premium">
                <Phone className="w-5 h-5" /> Call Mike Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ====== 5. SERVICE AREA ====== */}
      <section id="service-area" className="section-light py-28 relative" aria-label="Service area">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="eyebrow">Where We Work</p>
            <h2 className="section-title">Serving All of Broward County</h2>
            <p className="section-subtitle mx-auto">We cover North Lauderdale and all cities within a 50-mile radius. See your city below.</p>
          </div>

          <div className="grid lg:grid-cols-5 gap-8 items-start">
            {/* Map — 3/5 */}
            <div className="lg:col-span-3 rounded-3xl overflow-hidden border border-neutral-200 shadow-premium">
              <MapLoader />
              <div className="bg-brand-600 px-6 py-4 flex items-center justify-between">
                <div>
                  <div className="text-white font-display font-bold text-sm">Andrews Coastal Plumbing</div>
                  <div className="text-brand-200 text-xs">North Lauderdale, FL · 50-mile service radius</div>
                </div>
                <a href="tel:5614678277" className="bg-white text-brand-700 font-bold text-xs px-4 py-2 rounded-xl hover:bg-brand-50 transition-colors gap-1.5 flex items-center">
                  <Phone className="w-3.5 h-3.5" /> Call Now
                </a>
              </div>
            </div>

            {/* City list — 2/5 */}
            <div className="lg:col-span-2">
              <h3 className="font-display font-bold text-neutral-900 text-lg mb-4">Cities We Serve</h3>
              <div className="grid grid-cols-1 gap-1.5 max-h-[520px] overflow-y-auto pr-1 scrollbar-thin">
                {cities.map((c) => (
                  <div key={c.city} className="flex items-center justify-between px-4 py-2.5 rounded-xl border border-neutral-100 bg-neutral-50 hover:border-brand-300 hover:bg-brand-50 transition-colors group">
                    <div className="flex items-center gap-2.5">
                      <MapPin className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                      <span className="font-medium text-neutral-800 text-sm">{c.city}</span>
                    </div>
                    <span className="text-xs font-bold text-neutral-400 bg-white group-hover:bg-brand-100 group-hover:text-brand-600 px-2 py-0.5 rounded-full border border-neutral-200 transition-colors">{c.zip}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-neutral-400 mt-3 text-center">Not on the list? Call us — we may still cover your area!</p>
              <a href="tel:5614678277" className="btn-primary w-full mt-3 gap-2 text-sm">
                <Phone className="w-4 h-4" /> Confirm Coverage
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ====== 6. TESTIMONIALS ====== */}
      <section id="testimonials" className="py-28 relative overflow-hidden bg-brand-950" aria-label="Testimonials">
        <div className="absolute inset-0 bg-grid-dark pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-64 bg-brand-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-brand-400 font-bold tracking-widest uppercase text-sm mb-3">Real Reviews</p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold text-white mb-4">What Neighbors Are Saying</h2>
            <p className="text-brand-200/70 text-lg">Verified customer reviews from Nextdoor across North Lauderdale and Broward County.</p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white/[0.06] border border-white/[0.10] rounded-3xl p-7 flex flex-col gap-5 hover:bg-white/[0.10] transition-colors">
                <Quote className="w-8 h-8 text-brand-500 opacity-60" />
                <div className="flex gap-0.5">
                  {[...Array(t.stars)].map((_, j) => <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />)}
                </div>
                <p className="text-brand-100/80 text-sm leading-relaxed flex-1">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                  <div className="w-10 h-10 rounded-full bg-brand-600 flex items-center justify-center font-display font-extrabold text-white text-lg shrink-0">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-white text-sm">{t.name}</div>
                    <div className="text-brand-400 text-xs">{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA under testimonials */}
          <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="tel:5614678277" className="btn-white gap-2 shadow-premium">
              <Phone className="w-5 h-5" /> Call (561) 467-8277
            </a>
            <a href="#contact" className="btn-primary gap-2">
              Get My Free Estimate <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* ====== 7. FAQ ====== */}
      <section id="faq" className="section-muted py-28 relative overflow-hidden" aria-label="FAQ">
        <div className="absolute inset-0 bg-grid pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left — sticky CTA image */}
            <div className="hidden lg:block sticky top-24">
              <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-premium">
                <Image src="/images/service.png" alt="Plumbing services" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 space-y-4">
                  <h3 className="font-display font-extrabold text-2xl text-white">Still have questions?</h3>
                  <p className="text-brand-200/80 text-sm">Call Mike directly and get honest answers — no sales pitch.</p>
                  <a href="tel:5614678277" className="btn-white gap-2 inline-flex">
                    <Phone className="w-5 h-5" /> (561) 467-8277
                  </a>
                </div>
              </div>
            </div>

            {/* Right — FAQs */}
            <div>
              <p className="eyebrow">Common Questions</p>
              <h2 className="section-title">Frequently Asked Questions</h2>
              <div className="mt-10 space-y-3">
                {faqs.map((faq, i) => (
                  <details key={i} className="group bg-white border border-neutral-200 rounded-2xl overflow-hidden hover:border-brand-300 transition-colors [&_summary::-webkit-details-marker]:hidden shadow-sm">
                    <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer font-display font-bold text-neutral-900 text-base select-none">
                      <span>{faq.q}</span>
                      <span className="w-8 h-8 rounded-full bg-brand-100 group-open:bg-brand-600 flex items-center justify-center shrink-0 transition-all group-open:rotate-180">
                        <svg className="w-4 h-4 text-brand-600 group-open:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </span>
                    </summary>
                    <div className="px-6 pb-5 text-neutral-600 text-sm leading-relaxed border-t border-neutral-100 pt-4">
                      {faq.a}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====== 8. CONTACT / FINAL CTA ====== */}
      <section id="contact" className="section-darker py-28 relative overflow-hidden" aria-label="Contact">
        <div className="absolute inset-0 bg-grid-dark pointer-events-none" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-600/15 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-500/10 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/4" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-14 items-start">
          {/* Left */}
          <div className="space-y-10">
            <div>
              <p className="text-brand-400 font-bold tracking-widest uppercase text-sm mb-3">Get In Touch</p>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">Let's Fix Your <br/>Plumbing Today</h2>
              <p className="text-brand-200/70 text-lg leading-relaxed">Reach out through any channel below, or fill in the form and Mike will personally get back to you within minutes.</p>
            </div>

            <div className="space-y-4">
              {[
                { icon: Phone, label: "Phone / Text", value: "(561) 467-8277", href: "tel:5614678277", hint: "Call or text anytime — we pick up" },
                { icon: MapPin, label: "Location", value: "North Lauderdale, FL 33068", href: "#service-area", hint: "Serving all of Broward County" },
                { icon: Clock, label: "Hours", value: "Mon–Sat: 7am–7pm | Emergency: 24/7", href: null, hint: "Same-day bookings available" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-5 bg-white/[0.06] border border-white/[0.12] rounded-2xl p-5 hover:bg-white/[0.10] transition-colors">
                  <div className="w-11 h-11 rounded-xl bg-brand-600/50 border border-brand-500/40 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-brand-400 text-xs font-semibold uppercase tracking-wider mb-0.5">{item.label}</div>
                    {item.href ? (
                      <a href={item.href} className="font-display font-bold text-white hover:text-brand-300 transition-colors text-lg">
                        {item.value}
                      </a>
                    ) : (
                      <div className="font-display font-bold text-white text-lg">{item.value}</div>
                    )}
                    <div className="text-brand-400/70 text-xs mt-0.5">{item.hint}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Mini service list */}
            <div className="bg-white/[0.06] border border-white/[0.12] rounded-2xl p-6">
              <h4 className="font-display font-bold text-white mb-4 text-sm">Services Available</h4>
              <div className="grid grid-cols-2 gap-2">
                {["Service Plumbing","Drain Cleaning","Water Heaters","Leak Repair","Toilet & Faucets","Garbage Disposal"].map((s) => (
                  <div key={s} className="flex items-center gap-2 text-brand-300 text-sm">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-white rounded-3xl shadow-premium overflow-hidden">
            <div className="bg-brand-600 px-8 py-6">
              <h3 className="font-display font-extrabold text-xl text-white">Send Us a Message</h3>
              <p className="text-brand-200 text-sm mt-1">We respond within minutes during business hours.</p>
            </div>
            <form className="p-8 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="c-first" className="text-sm font-semibold text-neutral-700">First Name</label>
                  <input id="c-first" className="form-input" placeholder="John" />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="c-last" className="text-sm font-semibold text-neutral-700">Last Name</label>
                  <input id="c-last" className="form-input" placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="c-phone" className="text-sm font-semibold text-neutral-700">Phone Number *</label>
                <input id="c-phone" type="tel" className="form-input" placeholder="(561) 000-0000" required />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="c-email" className="text-sm font-semibold text-neutral-700">Email Address</label>
                <input id="c-email" type="email" className="form-input" placeholder="you@email.com" />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="c-service" className="text-sm font-semibold text-neutral-700">Service Needed</label>
                <select id="c-service" className="form-input appearance-none">
                  <option value="">Select a service...</option>
                  <option>Service Plumbing</option>
                  <option>Drain Cleaning</option>
                  <option>Water Heater</option>
                  <option>Toilet / Faucet</option>
                  <option>Leak Detection</option>
                  <option>Garbage Disposal</option>
                  <option>Emergency</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="c-msg" className="text-sm font-semibold text-neutral-700">Message</label>
                <textarea id="c-msg" className="form-textarea" placeholder="Describe your plumbing issue..." />
              </div>
              <button type="submit" className="btn-primary w-full text-base gap-2 shadow-premium">
                Send Message <ArrowRight className="w-5 h-5" />
              </button>
              <p className="text-xs text-neutral-400 text-center">🔒 Private & Secure. We never share your info.</p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
