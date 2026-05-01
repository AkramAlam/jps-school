import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function PageHero({ title, subtitle, breadcrumb }) {
  return (
    <div className="relative overflow-hidden text-center"
      style={{
        background: 'linear-gradient(135deg, #0a1628 0%, #1a2f52 60%, #0a1628 100%)',
        padding: '140px 24px 70px',
      }}
    >
      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23c9a84c'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Decorative rings */}
      <div className="absolute top-10 right-10 w-64 h-64 rounded-full border border-gold/10" />
      <div className="absolute top-16 right-16 w-48 h-48 rounded-full border border-gold/10" />
      <div className="absolute bottom-10 left-10 w-40 h-40 rounded-full border border-gold/10" />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Breadcrumb */}
        {breadcrumb && (
          <div className="flex items-center justify-center gap-2 mb-4 text-sm text-white/50">
            <Link to="/" className="hover:text-gold transition-colors">Home</Link>
            <span className="text-gold">›</span>
            <span className="text-white/70">{breadcrumb}</span>
          </div>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-playfair font-black text-white mb-4"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.15 }}
        >
          {title}
        </motion.h1>

        {/* Gold bar */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 60 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="h-1 bg-gold mx-auto mb-5 rounded-full"
        />

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg max-w-xl mx-auto"
            style={{ color: 'rgba(255,255,255,0.72)', lineHeight: 1.8 }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </div>
  )
}