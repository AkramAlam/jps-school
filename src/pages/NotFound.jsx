import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageWrapper from '../components/PageWrapper'

export default function NotFound() {
  return (
    <PageWrapper>
      <div
        className="min-h-screen flex flex-col items-center justify-center text-center px-6"
        style={{
          background: 'linear-gradient(135deg,#0a1628,#1a2f52)',
          paddingTop: 80,
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, type: 'spring' }}
        >
          <div className="text-9xl mb-6">🏫</div>
          <h1
            className="font-playfair font-black text-white mb-3"
            style={{ fontSize: 'clamp(2rem,5vw,4rem)' }}
          >
            404
          </h1>
          <h2
            className="font-playfair font-bold text-2xl mb-3"
            style={{ color: '#c9a84c' }}
          >
            Page Not Found
          </h2>
          <p
            className="text-lg mb-10 max-w-md mx-auto"
            style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.8 }}
          >
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/"
              className="px-7 py-3 rounded text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              style={{ background: '#c9a84c', color: '#0a1628' }}
            >
              ← Back to Home
            </Link>
            <Link
              to="/contact"
              className="px-7 py-3 rounded text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:-translate-y-1"
              style={{ border: '2px solid #c9a84c', color: '#c9a84c' }}
            >
              Contact Us
            </Link>
          </div>
        </motion.div>
      </div>
    </PageWrapper>
  )
}