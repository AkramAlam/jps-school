import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  {
    label: 'About',
    children: [
      { label: 'About JPS', path: '/about' },
      { label: "Chairman's Message", path: '/about/chairman' },
      { label: "Principal's Message", path: '/about/principal' },
      { label: 'Vision & Mission', path: '/about/vision' },
    ],
  },
  {
    label: 'Academics',
    children: [
      { label: 'Pre-Primary Wing', path: '/academics/pre-primary' },
      { label: 'Primary Wing', path: '/academics/primary' },
      { label: 'Middle Wing', path: '/academics/middle' },
      { label: 'Senior Wing', path: '/academics/senior' },
      { label: 'Academic Results', path: '/academics/results' },
    ],
  },
  {
    label: 'Administration',
    children: [
      { label: 'General Information', path: '/administration/general' },
      { label: 'Fee Structure', path: '/administration/fees' },
      { label: 'Infrastructure', path: '/administration/infrastructure' },
      { label: 'Notice Board', path: '/administration/notices' },
    ],
  },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const [mobileDropdown, setMobileDropdown] = useState(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setMobileDropdown(null)
  }, [pathname])

  const isActive = (path) =>
    path && (pathname === path || (path !== '/' && pathname.startsWith(path)))

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? 'rgba(10,22,40,0.98)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.3)' : 'none',
      }}
    >
      {/* Top announcement bar */}
      <AnimatePresence>
        {!scrolled && (
          <motion.div
            initial={{ height: 36, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-gold text-navy text-center text-xs font-bold 
                       tracking-wide overflow-hidden flex items-center justify-center"
          >
            🎓 Admission Open 2025–26 &nbsp;|&nbsp; Call: +91 85952 53593
            &nbsp;|&nbsp; +91 98917 48855
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div
            className="w-11 h-11 rounded-full flex items-center justify-center 
                       font-playfair font-black text-base"
            style={{ background: '#c9a84c', color: '#0a1628' }}
          >
            JPS
          </div>
          <div>
            <div className="font-playfair font-bold text-white text-base leading-tight">
              Jaypee Public School
            </div>
            <div className="text-xs tracking-widest uppercase text-gold">
              CBSE Affiliated · Faridabad
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  className={`flex items-center gap-1 px-3 py-2 text-sm font-medium 
                             rounded transition-colors duration-200
                             ${openDropdown === item.label ? 'text-gold' : 'text-white hover:text-gold'}`}
                >
                  {item.label}
                  <motion.span
                    animate={{ rotate: openDropdown === item.label ? 180 : 0 }}
                    className="text-xs opacity-70"
                  >
                    ▾
                  </motion.span>
                </button>

                <AnimatePresence>
                  {openDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 bg-white rounded-xl 
                                 shadow-2xl overflow-hidden z-50 min-w-52"
                      style={{ borderTop: '3px solid #c9a84c' }}
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          className="block px-5 py-3 text-sm text-navy 
                                     hover:bg-cream hover:text-gold hover:pl-7
                                     transition-all duration-200 border-b border-gray-50
                                     last:border-0"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={item.label}
                to={item.path}
                className={`relative px-3 py-2 text-sm font-medium rounded 
                           transition-colors duration-200 group
                           ${isActive(item.path) ? 'text-gold' : 'text-white hover:text-gold'}`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-3 right-3 h-0.5 bg-gold 
                             rounded-full transition-all duration-300 origin-left
                             ${isActive(item.path) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
                />
              </Link>
            )
          )}

          <Link
            to="/admission"
            className="ml-3 px-5 py-2.5 rounded text-xs font-bold uppercase 
                       tracking-wider transition-all duration-300
                       hover:-translate-y-0.5 hover:shadow-lg hover:shadow-gold/30"
            style={{ background: '#c9a84c', color: '#0a1628' }}
          >
            Apply Now
          </Link>
        </div>

        {/* Hamburger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <motion.span
            animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="block w-6 h-0.5 bg-white rounded"
          />
          <motion.span
            animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
            className="block w-6 h-0.5 bg-white rounded"
          />
          <motion.span
            animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="block w-6 h-0.5 bg-white rounded"
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden"
            style={{ background: 'rgba(10,22,40,0.98)', borderTop: '1px solid rgba(255,255,255,0.08)' }}
          >
            <div className="px-6 py-4 space-y-1">
              {NAV_ITEMS.map((item) => (
                <div key={item.label}>
                  {item.children ? (
                    <>
                      <button
                        onClick={() =>
                          setMobileDropdown(
                            mobileDropdown === item.label ? null : item.label
                          )
                        }
                        className="w-full flex items-center justify-between py-3 
                                   text-white text-sm font-medium border-b border-white/10"
                      >
                        {item.label}
                        <motion.span
                          animate={{ rotate: mobileDropdown === item.label ? 180 : 0 }}
                          className="text-gold text-xs"
                        >
                          ▾
                        </motion.span>
                      </button>
                      <AnimatePresence>
                        {mobileDropdown === item.label && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="pl-4 overflow-hidden"
                          >
                            {item.children.map((child) => (
                              <Link
                                key={child.path}
                                to={child.path}
                                className="block py-2.5 text-sm text-white/65 
                                           hover:text-gold transition-colors"
                              >
                                › {child.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      to={item.path}
                      className="block py-3 text-sm font-medium text-white 
                                 hover:text-gold transition-colors border-b border-white/10"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
              <div className="pt-4">
                <Link
                  to="/admission"
                  className="block text-center py-3 rounded text-xs font-bold 
                             uppercase tracking-wider"
                  style={{ background: '#c9a84c', color: '#0a1628' }}
                >
                  🎓 Apply for Admission
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}