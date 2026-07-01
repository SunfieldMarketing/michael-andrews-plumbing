import { Phone, Mail, Clock, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-green-50 py-16 px-4 sm:px-6 lg:px-8 border-t border-primary-light/20 relative">
      <div className="absolute inset-0 bg-grid-pattern-light opacity-[0.02]"></div>
      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Branding */}
        <div className="space-y-4">
          <h3 className="font-display font-extrabold text-2xl text-white">Andrews Coastal Plumbing</h3>
          <p className="text-green-50/70 max-w-xs">
            Professional, reliable, and transparent plumbing services for the North Lauderdale community and beyond.
          </p>
        </div>

        {/* Links */}
        <div className="space-y-4">
          <h4 className="font-display font-bold text-lg text-white">Quick Links</h4>
          <ul className="space-y-2 text-green-50/80">
            <li><a href="#services" className="hover:text-primary-light transition-colors">Our Services</a></li>
            <li><a href="#about" className="hover:text-primary-light transition-colors">Why Choose Us</a></li>
            <li><a href="#testimonials" className="hover:text-primary-light transition-colors">Testimonials</a></li>
            <li><a href="#contact" className="hover:text-primary-light transition-colors">Contact Us</a></li>
          </ul>
        </div>

        {/* Services */}
        <div className="space-y-4">
          <h4 className="font-display font-bold text-lg text-white">Services</h4>
          <ul className="space-y-2 text-green-50/80">
            <li>Service Plumbing</li>
            <li>Blockages & Clogs</li>
            <li>Water Heaters</li>
            <li>Toilets & Faucets</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <h4 className="font-display font-bold text-lg text-white">Contact Info</h4>
          <ul className="space-y-3 text-green-50/80">
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-primary-light" />
              <span>(561) 467-8277</span>
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-primary-light" />
              <span>North Lauderdale, FL</span>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-primary-light" />
              <span>Emergency Services Available</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-green-50/10 text-center text-sm text-green-50/50">
        <p>© {new Date().getFullYear()} Michael Andrews Plumbing. All rights reserved.</p>
      </div>
    </footer>
  )
}
