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
} from "lucide-react";

/* ─── DATA ─────────────────────────────────────── */
const services = [
  {
    icon: Wrench,
    title: "Service Plumbing",
    desc: "From routine maintenance to complex repairs — we keep your pipes flowing perfectly.",
    color: "bg-brand-50 text-brand-600",
  },
  {
    icon: Droplets,
    title: "Drain Cleaning",
    desc: "Fast, thorough drain clearing for sinks, showers, tubs, and main sewer lines.",
    color: "bg-sky-50 text-sky-600",
  },
  {
    icon: Zap,
    title: "Water Heater Services",
    desc: "Installation, repair, and maintenance for tank and tankless water heaters.",
    color: "bg-amber-50 text-amber-600",
  },
  {
    icon: Wrench,
    title: "Toilet & Faucet Repair",
    desc: "Fixing running toilets, leaky faucets, worn seals, and worn-out fixtures.",
    color: "bg-purple-50 text-purple-600",
  },
  {
    icon: Droplets,
    title: "Leak Detection & Repair",
    desc: "Don't let small leaks become big disasters. We locate and fix them fast.",
    color: "bg-brand-50 text-brand-600",
  },
  {
    icon: Wrench,
    title: "Garbage Disposal",
    desc: "Repairing jammed disposals or installing new units in your kitchen.",
    color: "bg-green-50 text-green-600",
  },
];

const stats = [
  { value: "500+", label: "Jobs Completed" },
  { value: "5★", label: "Average Rating" },
  { value: "24/7", label: "Emergency Ready" },
  { value: "Same", label: "Day Service" },
];

const whyUs = [
  {
    icon: ShieldCheck,
    title: "Licensed & Insured",
    desc: "Fully licensed plumber you can trust with your home.",
  },
  {
    icon: Clock,
    title: "Fast Response Times",
    desc: "Same-day service and 24/7 emergency availability.",
  },
  {
    icon: ThumbsUp,
    title: "Upfront Pricing",
    desc: "No surprises. Transparent quotes before any work begins.",
  },
  {
    icon: Award,
    title: "100% Satisfaction",
    desc: "We're not done until you're completely happy with the work.",
  },
  {
    icon: MapPin,
    title: "Truly Local",
    desc: "A real North Lauderdale neighbor — not a franchise.",
  },
  {
    icon: CheckCircle2,
    title: "Nextdoor Verified",
    desc: "Trusted and recommended by your neighbors in the community.",
  },
];

const testimonials = [
  {
    text: "Mike came out the same day and fixed my burst pipe within an hour. Super professional, cleaned up after himself, and didn't overcharge. I'll only use Andrews Coastal from now on!",
    name: "Sarah T.",
    location: "North Lauderdale",
    stars: 5,
  },
  {
    text: "We had a major clog in our main line that two other plumbers couldn't fix. Mike cleared it fast and explained everything clearly. Absolutely the best plumber I've ever hired.",
    name: "James R.",
    location: "Tamarac",
    stars: 5,
  },
  {
    text: "Replaced our aging water heater quickly and efficiently. Mike was on time, professional, and the new unit works flawlessly. Highly recommended for anyone in Broward County.",
    name: "Linda K.",
    location: "Margate",
    stars: 5,
  },
  {
    text: "I found Mike through Nextdoor and he lived up to every review. He fixed three different issues in one visit for a fair price. A truly trustworthy local plumber.",
    name: "Carlos M.",
    location: "Coral Springs",
    stars: 5,
  },
];

const faqs = [
  {
    q: "Do you offer emergency plumbing services?",
    a: "Yes! We offer 24/7 emergency services for burst pipes, major leaks, and other urgent plumbing issues. Call us directly at (561) 467-8277 for immediate assistance.",
  },
  {
    q: "What areas do you serve?",
    a: "We primarily serve North Lauderdale, Tamarac, Margate, Coral Springs, and Pompano Beach across Broward County, FL.",
  },
  {
    q: "How much does a service call cost?",
    a: "We provide upfront, transparent pricing before any work begins. There are no hidden fees. Minor fixes have a standard service rate while more complex jobs receive a detailed estimate.",
  },
  {
    q: "How quickly can you respond to a plumbing issue?",
    a: "We offer same-day service for most calls booked before noon. Emergency situations are prioritized and we aim to be on-site within 1–2 hours.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Absolutely. Michael Andrews is a fully licensed and insured plumber, giving you complete peace of mind for every job.",
  },
];

const cities = [
  { city: "North Lauderdale", zip: "33068" },
  { city: "Tamarac", zip: "33321" },
  { city: "Margate", zip: "33063" },
  { city: "Coral Springs", zip: "33065" },
  { city: "Pompano Beach", zip: "33069" },
  { city: "Coconut Creek", zip: "33073" },
  { city: "Deerfield Beach", zip: "33441" },
  { city: "Lauderhill", zip: "33313" },
];

const trustBadges = [
  { icon: ShieldCheck, label: "Licensed & Insured" },
  { icon: Star, label: "5-Star Rated" },
  { icon: CheckCircle2, label: "Nextdoor Verified" },
  { icon: Clock, label: "Same-Day Service" },
  { icon: ThumbsUp, label: "500+ Happy Clients" },
  { icon: Award, label: "100% Satisfaction" },
];

/* ─── PAGE ─────────────────────────────────────── */
export default function Home() {
  return (
    <>
      {/* ====== 1. HERO ====== */}
      <section className="relative min-h-screen flex items-center overflow-hidden" aria-label="Hero">
        {/* BG image with overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero.png"
            alt="Professional plumber in North Lauderdale"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-brand-950/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-950/95 via-brand-950/70 to-transparent" />
          {/* subtle grid texture */}
          <div className="absolute inset-0 bg-grid-dark opacity-60" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-20 grid lg:grid-cols-12 gap-12 items-center">
          {/* Left: Copy */}
          <div className="lg:col-span-6 xl:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2 bg-brand-600/20 border border-brand-500/30 rounded-full px-4 py-1.5 text-brand-300 text-sm font-semibold backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
              North Lauderdale's #1 Local Plumber
            </div>

            <h1 className="font-display font-extrabold text-5xl sm:text-6xl xl:text-7xl text-white leading-[1.05]">
              Fast & Reliable <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-accent-400">
                Plumbing Services
              </span>
            </h1>

            <p className="text-brand-200/80 text-lg sm:text-xl max-w-xl leading-relaxed">
              Hi, I'm <strong className="text-white">Mike Andrews</strong> — your local, licensed plumber in North Lauderdale. I provide honest, affordable plumbing with same-day service and no hidden fees.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:5614678277" className="btn-white text-base gap-2 shadow-premium">
                <Phone className="w-5 h-5" />
                Call (561) 467-8277
              </a>
              <a href="#contact" className="btn-primary text-base gap-2 bg-brand-600 border-0">
                Get Free Estimate <ArrowRight className="w-5 h-5" />
              </a>
            </div>

            {/* Mini stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-4 text-center">
                  <div className="font-display font-extrabold text-2xl text-white">{s.value}</div>
                  <div className="text-xs text-brand-300 font-medium mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Lead Form */}
          <div className="lg:col-span-6 xl:col-span-5">
            <div className="card-glass rounded-3xl shadow-premium overflow-hidden">
              <div className="bg-brand-600 px-8 py-5">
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

      {/* ====== 2. SOCIAL PROOF STRIP ====== */}
      <section className="bg-brand-600 py-0 overflow-hidden relative" aria-label="Trust badges">
        <div className="flex w-full">
          {/* Scrolling ticker */}
          <div className="w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_80px,black_calc(100%-80px),transparent)]">
            <div className="flex w-max animate-marquee gap-0">
              {[...trustBadges, ...trustBadges, ...trustBadges].map((b, i) => (
                <div key={i} className="flex items-center gap-3 px-10 py-5 border-r border-white/20 shrink-0">
                  <b.icon className="w-5 h-5 text-white/80" />
                  <span className="text-white font-bold text-sm whitespace-nowrap">{b.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====== 3. SERVICES ====== */}
      <section id="services" className="section-muted py-32 relative overflow-hidden" aria-label="Services">
        <div className="absolute inset-0 bg-grid pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="eyebrow">What We Do</p>
            <h2 className="section-title">Expert Plumbing Services</h2>
            <p className="section-subtitle mx-auto">
              No job is too big or too small. We handle everything from routine maintenance to full emergency repairs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <div key={i} className="card-service group">
                <div className={`w-14 h-14 rounded-2xl ${s.color} flex items-center justify-center mb-5`}>
                  <s.icon className="w-7 h-7" />
                </div>
                <h3 className="font-display font-bold text-xl text-neutral-900 mb-3">{s.title}</h3>
                <p className="text-neutral-500 leading-relaxed text-sm">{s.desc}</p>
                <div className="mt-6 flex items-center gap-1.5 text-brand-600 font-semibold text-sm group-hover:gap-3 transition-all">
                  Learn more <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a href="tel:5614678277" className="btn-primary gap-2 text-base">
              <Phone className="w-5 h-5" /> Call for Any Service
            </a>
          </div>
        </div>
      </section>

      {/* ====== 4. WHY CHOOSE US ====== */}
      <section id="about" className="section-dark py-32 relative overflow-hidden" aria-label="Why choose us">
        <div className="absolute inset-0 bg-grid-dark pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Image with floating elements */}
            <div className="relative">
              <div className="relative h-[560px] rounded-3xl overflow-hidden shadow-premium">
                <Image src="/images/team.png" alt="Mike Andrews, professional plumber" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950/60 to-transparent" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-5 shadow-premium border border-neutral-100">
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
              {/* Floating rating */}
              <div className="absolute -top-5 -left-5 bg-brand-600 rounded-2xl p-4 shadow-premium">
                <div className="flex text-yellow-400 mb-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <div className="text-white font-display font-extrabold text-sm">5.0 Rating</div>
                <div className="text-brand-300 text-xs">Nextdoor Community</div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="space-y-8">
              <div>
                <p className="text-brand-400 font-bold tracking-widest uppercase text-sm mb-3">Why Mike?</p>
                <h2 className="section-title-light">Your Neighbor, Your Plumber</h2>
                <p className="section-subtitle-light mt-4">
                  Based right here in North Lauderdale, I treat every customer like a neighbor — because you are one. No price gouging, no runaround, just honest plumbing done right.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {whyUs.map((w, i) => (
                  <div key={i} className="card-dark flex items-start gap-4 p-5">
                    <div className="w-10 h-10 rounded-xl bg-brand-600/30 border border-brand-500/30 flex items-center justify-center shrink-0">
                      <w.icon className="w-5 h-5 text-brand-400" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-white text-sm mb-1">{w.title}</h4>
                      <p className="text-brand-200/60 text-xs leading-relaxed">{w.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <a href="tel:5614678277" className="btn-white gap-2 inline-flex">
                <Phone className="w-5 h-5" /> Call Mike Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ====== 5. SERVICE AREA ====== */}
      <section id="service-area" className="section-light py-32 relative" aria-label="Service area">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="eyebrow">Where We Work</p>
            <h2 className="section-title">Proudly Serving Broward County</h2>
            <p className="section-subtitle mx-auto">
              We cover North Lauderdale and surrounding cities. See if we serve your area below.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-10 items-start">
            {/* Map — 2/3 width */}
            <div className="lg:col-span-2 rounded-3xl overflow-hidden border border-neutral-200 shadow-premium">
              <MapLoader />
            </div>

            {/* City cards — 1/3 width */}
            <div className="space-y-3">
              <h3 className="font-display font-bold text-neutral-900 text-lg mb-4">Cities We Serve</h3>
              {cities.map((c) => (
                <div key={c.city} className="flex items-center justify-between px-5 py-3.5 rounded-2xl border border-neutral-100 bg-white hover:border-brand-300 hover:bg-brand-50 transition-colors group">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-brand-500 shrink-0" />
                    <span className="font-semibold text-neutral-800 text-sm">{c.city}</span>
                  </div>
                  <span className="text-xs font-bold text-neutral-400 bg-neutral-100 group-hover:bg-brand-100 group-hover:text-brand-600 px-2.5 py-1 rounded-full transition-colors">{c.zip}</span>
                </div>
              ))}
              <a href="tel:5614678277" className="btn-primary w-full mt-4 gap-2 text-sm">
                <Phone className="w-4 h-4" /> Call to Confirm Coverage
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ====== 6. TESTIMONIALS ====== */}
      <section id="testimonials" className="section-muted py-32 relative overflow-hidden" aria-label="Testimonials">
        <div className="absolute inset-0 bg-grid pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="eyebrow">Real Reviews</p>
            <h2 className="section-title">What Neighbors Are Saying</h2>
            <p className="section-subtitle mx-auto">
              Verified customer reviews from Nextdoor and Google across North Lauderdale and Broward County.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white rounded-3xl p-7 border border-neutral-100 shadow-md flex flex-col gap-5 hover:shadow-xl transition-shadow">
                {/* Stars */}
                <div className="flex gap-0.5">
                  {[...Array(t.stars)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-neutral-700 text-sm leading-relaxed flex-1 italic">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-2 border-t border-neutral-100">
                  <div className="w-10 h-10 rounded-full bg-brand-600 flex items-center justify-center font-display font-extrabold text-white text-lg">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-neutral-900 text-sm">{t.name}</div>
                    <div className="text-neutral-400 text-xs">{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== 7. FAQ ====== */}
      <section id="faq" className="section-light py-32 relative" aria-label="FAQ">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="eyebrow">Common Questions</p>
            <h2 className="section-title">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group bg-neutral-50 border border-neutral-200 rounded-2xl overflow-hidden hover:border-brand-300 transition-colors [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer font-display font-bold text-neutral-900 text-base select-none">
                  <span>{faq.q}</span>
                  <span className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center shrink-0 transition-transform group-open:rotate-180">
                    <svg className="w-4 h-4 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </summary>
                <div className="px-6 pb-5 text-neutral-600 text-sm leading-relaxed border-t border-neutral-200 pt-4">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ====== 8. CONTACT / FINAL CTA ====== */}
      <section id="contact" className="section-darker py-32 relative overflow-hidden" aria-label="Contact">
        <div className="absolute inset-0 bg-grid-dark pointer-events-none" />
        {/* Decorative gradient orb */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-600/20 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Contact info */}
          <div className="space-y-10">
            <div>
              <p className="text-brand-400 font-bold tracking-widest uppercase text-sm mb-3">Get In Touch</p>
              <h2 className="section-title-light">Let's Fix Your Plumbing Today</h2>
              <p className="section-subtitle-light mt-4">
                Reach out through any of the channels below or fill out the form and Mike will personally get back to you within minutes.
              </p>
            </div>

            <div className="space-y-5">
              {[
                {
                  icon: Phone,
                  label: "Phone / Text",
                  value: "(561) 467-8277",
                  href: "tel:5614678277",
                  hint: "Call or text anytime",
                },
                {
                  icon: MapPin,
                  label: "Location",
                  value: "North Lauderdale, FL 33068",
                  href: "#service-area",
                  hint: "Serving all of Broward County",
                },
                {
                  icon: Clock,
                  label: "Hours",
                  value: "Mon–Sat: 7am–7pm | Emergency: 24/7",
                  href: null,
                  hint: "Same-day bookings available",
                },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-5 card-dark p-5">
                  <div className="w-11 h-11 rounded-xl bg-brand-600/40 border border-brand-500/30 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-brand-300" />
                  </div>
                  <div>
                    <div className="text-brand-400 text-xs font-semibold uppercase tracking-wider mb-0.5">{item.label}</div>
                    {item.href ? (
                      <a href={item.href} className="font-display font-bold text-white hover:text-brand-300 transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <div className="font-display font-bold text-white">{item.value}</div>
                    )}
                    <div className="text-brand-300/60 text-xs mt-0.5">{item.hint}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Contact form */}
          <div className="bg-white rounded-3xl shadow-premium overflow-hidden">
            <div className="bg-brand-600 px-8 py-6">
              <h3 className="font-display font-extrabold text-xl text-white">Send Us a Message</h3>
              <p className="text-brand-200 text-sm mt-1">We'll respond within minutes during business hours.</p>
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
              <p className="text-xs text-neutral-400 text-center">🔒 Private & Secure. No spam, ever.</p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
