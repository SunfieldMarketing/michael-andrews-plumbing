import Image from "next/image"
import MapLoader from "@/components/MapLoader"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Shield, Clock, Wrench, Droplets, ArrowRight, Star, Phone } from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden flex items-center justify-center min-h-[90vh]">
        <div className="absolute inset-0 z-0">
          <Image src="/images/hero.png" alt="Professional Plumber" fill className="object-cover opacity-20 dark:opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        </div>
        
        <div className="container px-4 md:px-6 relative z-10 flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 space-y-8">
            <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary/10 text-primary">
              Serving North Lauderdale & Beyond
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Reliable Plumbing <br className="hidden md:block" />
              <span className="text-primary text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">When You Need It</span>
            </h1>
            <p className="max-w-[600px] text-lg text-muted-foreground md:text-xl/relaxed">
              Hi, I'm Michael Andrews. A verified local neighbor delivering top-tier plumbing services for homes and businesses. Let's fix your problems today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="h-12 px-8 text-base shadow-lg shadow-primary/20">
                Get a Free Quote <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 text-base">
                View Our Services
              </Button>
            </div>
          </div>
          
          {/* Lead Capture Form */}
          <div className="w-full max-w-md lg:w-1/3 p-6 sm:p-8 rounded-2xl border border-border/50 bg-background/80 backdrop-blur-xl shadow-2xl">
            <h3 className="text-2xl font-bold mb-2">Request Service</h3>
            <p className="text-sm text-muted-foreground mb-6">Fill out the form below and Mike will get back to you ASAP.</p>
            <form className="space-y-4" action="#" method="POST">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Name</label>
                <input id="name" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" placeholder="John Doe" required />
              </div>
              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Phone Number</label>
                <input id="phone" type="tel" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" placeholder="(561) 467-8277" required />
              </div>
              <div className="space-y-2">
                <label htmlFor="issue" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Describe Issue</label>
                <textarea id="issue" className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" placeholder="Leaky faucet in kitchen..." required />
              </div>
              <Button type="submit" className="w-full mt-2 h-12 text-base font-bold">
                Send Request
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Social Proof Marquee */}
      <section className="border-y border-border/50 bg-muted/30 py-8 overflow-hidden relative flex flex-col items-center justify-center">
        <p className="text-sm font-medium text-muted-foreground mb-6 uppercase tracking-widest">Trusted By The Community</p>
        <div className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
          <ul className="flex items-center justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none animate-marquee">
            <li className="flex items-center gap-2 text-xl font-bold text-slate-400"><CheckCircle2 className="text-primary"/> Nextdoor Verified</li>
            <li className="flex items-center gap-2 text-xl font-bold text-slate-400"><CheckCircle2 className="text-primary"/> North Lauderdale Favorite</li>
            <li className="flex items-center gap-2 text-xl font-bold text-slate-400"><CheckCircle2 className="text-primary"/> 100% Satisfaction</li>
            <li className="flex items-center gap-2 text-xl font-bold text-slate-400"><CheckCircle2 className="text-primary"/> Fast Response</li>
            <li className="flex items-center gap-2 text-xl font-bold text-slate-400"><CheckCircle2 className="text-primary"/> Emergency Ready</li>
          </ul>
          <ul className="flex items-center justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none animate-marquee" aria-hidden="true">
            <li className="flex items-center gap-2 text-xl font-bold text-slate-400"><CheckCircle2 className="text-primary"/> Nextdoor Verified</li>
            <li className="flex items-center gap-2 text-xl font-bold text-slate-400"><CheckCircle2 className="text-primary"/> North Lauderdale Favorite</li>
            <li className="flex items-center gap-2 text-xl font-bold text-slate-400"><CheckCircle2 className="text-primary"/> 100% Satisfaction</li>
            <li className="flex items-center gap-2 text-xl font-bold text-slate-400"><CheckCircle2 className="text-primary"/> Fast Response</li>
            <li className="flex items-center gap-2 text-xl font-bold text-slate-400"><CheckCircle2 className="text-primary"/> Emergency Ready</li>
          </ul>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-4 md:px-6 container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">Expert Plumbing Services</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">No job is too big or small. If you've got a problem, Mike can fix it.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Service Plumbing", desc: "General maintenance, repairs, and inspections to keep your pipes flowing smoothly.", icon: Wrench },
            { title: "Blockages & Clogs", desc: "Fast and effective drain clearing for sinks, showers, and main lines.", icon: Droplets },
            { title: "Water Heaters", desc: "Installation, repair, and maintenance for all types of water heaters.", icon: Clock },
            { title: "Toilets & Faucets", desc: "Fixing leaks, replacing fixtures, and upgrading your bathroom plumbing.", icon: Wrench },
            { title: "Small Leaks", desc: "Don't let a small leak turn into a big disaster. We find and fix them fast.", icon: Droplets },
            { title: "Garbage Disposals", desc: "Repairing jammed disposals or installing brand new units in your kitchen.", icon: Shield },
          ].map((service, i) => (
            <div key={i} className="group relative overflow-hidden rounded-2xl border border-border/50 bg-background p-8 transition-all hover:shadow-xl hover:border-primary/50">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <service.icon className="h-10 w-10 text-primary mb-6" />
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-muted-foreground">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="about" className="py-24 bg-muted/20 border-y border-border/30">
        <div className="container mx-auto px-4 md:px-6 flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2 relative h-[500px] rounded-3xl overflow-hidden border border-border/50 shadow-2xl">
            <Image src="/images/van.png" alt="Our Plumbing Van" fill className="object-cover" />
          </div>
          <div className="w-full lg:w-1/2 space-y-8">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Why Choose Michael Andrews?</h2>
            <p className="text-lg text-muted-foreground">
              We know that plumbing issues are stressful. That's why we bring prompt, honest, and reliable service to every single call. Based in North Lauderdale, we are your local experts.
            </p>
            <ul className="space-y-4">
              {[
                "Local Neighbor You Can Trust",
                "Upfront & Transparent Pricing",
                "Emergency Services Available",
                "Quality Workmanship Guaranteed"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-4 text-lg font-medium">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Service Area Map */}
      <section className="py-24 px-4 md:px-6 container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Our Service Area</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">Proudly serving North Lauderdale and the surrounding communities.</p>
        </div>
        <div className="max-w-5xl mx-auto">
          <MapLoader />
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {['North Lauderdale (33068)', 'Tamarac (33321)', 'Margate (33063)', 'Coral Springs (33065)', 'Pompano Beach (33069)'].map(city => (
              <span key={city} className="inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-medium bg-muted/50">
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Neighbor Reviews</h2>
            <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto">What the Nextdoor community is saying about our services.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { body: "Mike fixed my leaky faucet the same day I called him. Super professional and fair price. Highly recommend!", author: "Sarah T.", location: "North Lauderdale" },
              { body: "We had a major blockage in our main line. Mike came out and got it cleared fast. Very friendly and knowledgeable.", author: "James R.", location: "Tamarac" },
              { body: "Replaced our old water heater quickly. The work was incredibly clean. Will definitely call him again for any plumbing needs.", author: "Linda K.", location: "Margate" }
            ].map((testimonial, i) => (
              <div key={i} className="bg-background text-foreground rounded-2xl p-8 shadow-xl">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} className="h-5 w-5 fill-current" />)}
                </div>
                <p className="text-lg italic mb-6">"{testimonial.body}"</p>
                <div className="mt-auto flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                    {testimonial.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold">{testimonial.author}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-24 px-4 md:px-6 container mx-auto max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-4">
          {[
            { q: "Do you offer emergency services?", a: "Yes, we prioritize emergency calls like burst pipes or major leaks. Call us directly for immediate assistance." },
            { q: "What areas do you serve?", a: "We primarily serve North Lauderdale, FL, and nearby cities including Tamarac, Margate, and Coral Springs." },
            { q: "How much does a service call cost?", a: "We provide upfront pricing before any work begins. Minor fixes have a standard rate, while complex jobs receive a detailed estimate." }
          ].map((faq, i) => (
            <details key={i} className="group rounded-xl border border-border bg-background p-6 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer items-center justify-between font-semibold text-lg">
                {faq.q}
                <span className="relative ml-1.5 h-5 w-5 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 h-5 w-5 opacity-100 group-open:opacity-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <svg xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 h-5 w-5 opacity-0 group-open:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
              </summary>
              <p className="mt-4 text-muted-foreground">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Footer Contact CTA */}
      <footer className="bg-secondary mt-auto py-16 px-4 md:px-6 border-t border-border">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-6">Ready to get started?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Don't let plumbing problems disrupt your day. Reach out now for fast, reliable service in North Lauderdale.
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4 text-xl font-bold">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Phone className="h-6 w-6" />
                </div>
                (561) 467-8277
              </div>
            </div>
          </div>
          <div className="bg-background rounded-2xl p-8 border border-border shadow-sm">
            <h3 className="text-2xl font-bold mb-6">Send us a message</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" placeholder="Name" />
                <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" placeholder="Phone" />
              </div>
              <textarea className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm" placeholder="How can we help?" />
              <Button className="w-full">Submit</Button>
            </form>
          </div>
        </div>
        <div className="container mx-auto mt-16 pt-8 border-t border-border/50 text-center text-sm text-muted-foreground flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2026 Michael Andrews Plumbing. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
