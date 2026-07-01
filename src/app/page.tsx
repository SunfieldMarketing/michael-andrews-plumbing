import Image from "next/image"
import MapLoader from "@/components/MapLoader"
import { CheckCircle2, ShieldCheck, Clock, Wrench, Droplets, Star } from "lucide-react"

export default function Home() {
  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <Image 
            src="/images/hero.png" 
            alt="Professional Plumber in Luxury Home" 
            fill 
            className="object-cover" 
          />
          {/* CRITICAL OVERLAYS */}
          <div className="absolute inset-0 bg-primary-dark/60 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/90 to-transparent" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid lg:grid-cols-12 gap-12 items-center">
          
          <div className="col-span-12 lg:col-span-6 space-y-8">
            <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-bold bg-primary-light/20 text-primary-light border border-primary-light/50">
              North Lauderdale's Top Choice
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold text-white leading-tight">
              Reliable Plumbing <br/>
              <span className="text-primary-light">When You Need It</span>
            </h1>
            <p className="text-lg text-green-50/80 max-w-lg">
              Hi, I'm Michael Andrews. A verified local neighbor delivering top-tier plumbing services for homes and businesses. No high-pressure sales, just honest work.
            </p>
          </div>
          
          <div className="col-span-12 lg:col-span-6 flex justify-end">
            <div className="w-full max-w-md p-8 rounded-3xl glass-card relative overflow-hidden">
              <div className="absolute inset-0 bg-white/40" />
              <div className="relative z-10">
                <h3 className="text-2xl font-display font-bold text-gray-900 mb-2">Request Service</h3>
                <p className="text-sm text-gray-600 mb-6">Fill out the form below and Mike will get back to you ASAP.</p>
                <form className="space-y-4">
                  <div>
                    <label className="sr-only">Name</label>
                    <input className="w-full h-12 rounded-xl border-gray-200 bg-white/90 px-4 focus:ring-primary focus:border-primary" placeholder="Full Name" />
                  </div>
                  <div>
                    <label className="sr-only">Phone</label>
                    <input type="tel" className="w-full h-12 rounded-xl border-gray-200 bg-white/90 px-4 focus:ring-primary focus:border-primary" placeholder="Phone Number" />
                  </div>
                  <div>
                    <label className="sr-only">Issue</label>
                    <textarea className="w-full min-h-[100px] rounded-xl border-gray-200 bg-white/90 p-4 focus:ring-primary focus:border-primary" placeholder="Describe the plumbing issue..." />
                  </div>
                  <button type="submit" className="w-full h-14 bg-primary text-white font-bold rounded-xl hover:bg-primary-dark transition-colors premium-shadow">
                    Get Free Estimate
                  </button>
                </form>
              </div>
            </div>
          </div>
          
        </div>
      </section>

      {/* 2. Trust Badges */}
      <section className="bg-white py-8 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-8 md:gap-16">
          {[
            { icon: CheckCircle2, text: "Nextdoor Verified" },
            { icon: ShieldCheck, text: "Licensed & Insured" },
            { icon: Star, text: "100% Satisfaction" },
            { icon: Clock, text: "Fast Response" }
          ].map((badge, i) => (
            <div key={i} className="flex items-center gap-3">
              <badge.icon className="w-6 h-6 text-primary" />
              <span className="font-bold text-gray-900">{badge.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Services Grid */}
      <section id="services" className="py-32 relative bg-gray-50 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center mb-16">
            <p className="text-primary font-bold tracking-widest uppercase text-sm mb-4">Our Services</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">Expert Plumbing Solutions</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Service Plumbing", desc: "General maintenance, repairs, and inspections.", icon: Wrench },
              { title: "Blockages & Clogs", desc: "Fast and effective drain clearing for sinks, showers, and main lines.", icon: Droplets },
              { title: "Water Heaters", desc: "Installation, repair, and maintenance for all types of water heaters.", icon: Clock },
              { title: "Toilets & Faucets", desc: "Fixing leaks, replacing fixtures, and upgrading plumbing.", icon: Wrench },
              { title: "Small Leaks", desc: "Don't let a small leak turn into a big disaster. We find and fix them.", icon: Droplets },
              { title: "Garbage Disposals", desc: "Repairing jammed disposals or installing brand new units.", icon: ShieldCheck },
            ].map((service, i) => (
              <div key={i} className="glass-card p-8 rounded-[2.5rem] group hover:-translate-y-3 transition-transform duration-300">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 overflow-hidden">
                  <service.icon className="w-7 h-7 text-primary transition-transform duration-500 group-hover:scale-110" />
                </div>
                <h3 className="font-display font-bold text-2xl text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. Why Choose Us (Dark Mode) */}
      <section id="about" className="py-32 relative bg-primary-dark text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern-light opacity-[0.02]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Masked Image with Badge */}
          <div className="relative h-[600px] w-full rounded-[2.5rem] overflow-hidden premium-shadow">
            <Image src="/images/van.png" alt="Our Plumbing Van" fill className="object-cover" />
            <div className="absolute -bottom-8 -left-8 w-48 h-48 premium-shadow rounded-3xl overflow-hidden hidden md:block">
               <Image src="/images/badge.png" alt="15+ Years Experience" fill className="object-cover bg-white p-2" />
            </div>
          </div>
          
          {/* Right: Content */}
          <div>
            <p className="text-primary-light font-bold tracking-widest uppercase text-sm mb-4">Why Choose Andrews Coastal</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Your Local Plumbing Expert</h2>
            <p className="text-green-50/80 text-lg mb-8">
              We know that plumbing issues are stressful. That's why we bring prompt, honest, and reliable service to every single call. Based in North Lauderdale, we treat our neighbors right.
            </p>
            
            <ul className="space-y-6">
              {[
                "Local Neighbor You Can Trust",
                "Upfront & Transparent Pricing",
                "Emergency Services Available",
                "Quality Workmanship Guaranteed"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-2xl">
                  <div className="bg-primary p-2 rounded-xl text-white">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-lg">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          
        </div>
      </section>

      {/* 5. Service Area */}
      <section className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <p className="text-primary font-bold tracking-widest uppercase text-sm mb-4">Where We Work</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">Proudly Serving North Lauderdale</h2>
          </div>
          
          <div className="bg-gray-50 rounded-[2.5rem] p-8 md:p-12 border border-gray-100 premium-shadow">
            <MapLoader />
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              {['North Lauderdale (33068)', 'Tamarac (33321)', 'Margate (33063)', 'Coral Springs (33065)', 'Pompano Beach (33069)'].map(city => (
                <div key={city} className="bg-white text-primary-dark font-bold px-6 py-3 rounded-xl shadow-sm border border-gray-100">
                  {city}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Testimonials */}
      <section id="testimonials" className="py-32 bg-gray-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <p className="text-primary font-bold tracking-widest uppercase text-sm mb-4">Community Feedback</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">Neighbor Reviews</h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { body: "Mike fixed my leaky faucet the same day I called him. Super professional and fair price. Highly recommend!", author: "Sarah T.", location: "North Lauderdale" },
              { body: "We had a major blockage in our main line. Mike came out and got it cleared fast. Very friendly and knowledgeable.", author: "James R.", location: "Tamarac" },
              { body: "Replaced our old water heater quickly. The work was incredibly clean. Will definitely call him again.", author: "Linda K.", location: "Margate" }
            ].map((testimonial, i) => (
              <div key={i} className="glass-card p-8 rounded-3xl flex flex-col h-full">
                <div className="flex text-amber-400 mb-6 gap-1">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-gray-900 text-lg font-medium italic mb-8 flex-1">"{testimonial.body}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center font-bold text-white text-xl">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.author}</h4>
                    <p className="text-sm text-gray-500 font-medium">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* 7. FAQ */}
      <section className="py-32 bg-white relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <p className="text-primary font-bold tracking-widest uppercase text-sm mb-4">Have Questions?</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
          </div>
          
          <div className="space-y-6">
            {[
              { q: "Do you offer emergency services?", a: "Yes, we prioritize emergency calls like burst pipes or major leaks. Call us directly for immediate assistance." },
              { q: "What areas do you serve?", a: "We primarily serve North Lauderdale, FL, and nearby cities including Tamarac, Margate, and Coral Springs." },
              { q: "How much does a service call cost?", a: "We provide upfront pricing before any work begins. Minor fixes have a standard rate, while complex jobs receive a detailed estimate." }
            ].map((faq, i) => (
              <details key={i} className="group bg-gray-50 rounded-2xl p-6 border border-gray-100 cursor-pointer [&_summary::-webkit-details-marker]:hidden premium-shadow hover:border-primary/30 transition-colors">
                <summary className="flex items-center justify-between font-display font-bold text-xl text-gray-900">
                  {faq.q}
                  <span className="relative ml-1.5 h-6 w-6 flex-shrink-0 text-primary">
                    <svg className="absolute inset-0 opacity-100 group-open:opacity-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    <svg className="absolute inset-0 opacity-0 group-open:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </span>
                </summary>
                <p className="mt-4 text-gray-600 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

    </>
  )
}
