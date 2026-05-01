import { Link } from 'react-router-dom'

const quickLinks = [
  ['/', 'Home'],
  ['/about', 'About JPS'],
  ['/about/vision', 'Vision & Mission'],
  ['/about/chairman', "Chairman's Message"],
  ['/about/principal', "Principal's Message"],
  ['/admission', 'Admission'],
  ['/gallery', 'Gallery'],
  ['/contact', 'Contact Us'],
]

const academicLinks = [
  ['/academics/pre-primary', 'Pre-Primary Wing'],
  ['/academics/primary', 'Primary Wing'],
  ['/academics/middle', 'Middle Wing'],
  ['/academics/senior', 'Senior Wing'],
  ['/academics/results', 'Academic Results'],
  ['/administration/fees', 'Fee Structure'],
]

export default function Footer() {
  return (
    <footer style={{ background: '#060e1e' }}>
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center 
                           font-playfair font-black text-base flex-shrink-0"
                style={{ background: '#c9a84c', color: '#0a1628' }}
              >
                JPS
              </div>
              <div className="font-playfair font-bold text-white leading-tight">
                Jaypee Public School
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-5" style={{ color: 'rgba(255,255,255,0.45)' }}>
              Nurturing young minds with value-based education and holistic
              development since 2010. CBSE Affiliated, Faridabad.
            </p>
            <div className="flex gap-2">
              {['f', 'in', 'yt', '✉'].map((icon, i) => (
                
                  <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg flex items-center justify-center 
                             text-xs font-bold transition-all duration-200"
                  style={{ background: 'rgba(255,255,255,0.07)', color: 'white' }}
                  onMouseOver={e => {
                    e.currentTarget.style.background = '#c9a84c'
                    e.currentTarget.style.color = '#0a1628'
                  }}
                  onMouseOut={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.07)'
                    e.currentTarget.style.color = 'white'
                  }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-5 text-xs uppercase tracking-widest">
              Quick Links
            </h4>
            {quickLinks.map(([to, label]) => (
              <Link
                key={to}
                to={to}
                className="block text-sm mb-2.5 transition-all duration-200 
                           hover:pl-1"
                style={{ color: 'rgba(255,255,255,0.5)' }}
                onMouseOver={e => (e.currentTarget.style.color = '#c9a84c')}
                onMouseOut={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Academics */}
          <div>
            <h4 className="text-white font-bold mb-5 text-xs uppercase tracking-widest">
              Academics
            </h4>
            {academicLinks.map(([to, label]) => (
              <Link
                key={to}
                to={to}
                className="block text-sm mb-2.5 transition-all duration-200 
                           hover:pl-1"
                style={{ color: 'rgba(255,255,255,0.5)' }}
                onMouseOver={e => (e.currentTarget.style.color = '#c9a84c')}
                onMouseOut={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-5 text-xs uppercase tracking-widest">
              Contact Us
            </h4>
            {[
              ['📍', 'Surya Vihar Part III, Sehatpur, Faridabad, Haryana – 121013'],
              ['📞', '+91 85952 53593\n+91 98917 48855'],
              ['✉️', 'info@jpsfaridabad.com'],
              ['🌐', 'www.jpsfaridabad.com'],
            ].map(([icon, text], i) => (
              <div key={i} className="flex gap-3 mb-4">
                <span className="text-sm flex-shrink-0 mt-0.5">{icon}</span>
                <span
                  className="text-sm leading-relaxed whitespace-pre-line"
                  style={{ color: 'rgba(255,255,255,0.5)' }}
                >
                  {text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-wrap justify-between items-center gap-3 pt-6"
          style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
        >
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
            © 2025 Jaypee Public School, Faridabad. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
            CBSE Affiliated · Surya Vihar, Sehatpur, Faridabad
          </p>
        </div>
      </div>
    </footer>
  )
}