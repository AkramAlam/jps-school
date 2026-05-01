import { Link } from 'react-router-dom'
import PageWrapper from '../components/PageWrapper'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

export default function PrePrimary() {
  return (
    <PageWrapper>
      <PageHero
        title="Pre-Primary Wing"
        subtitle="Nursery to KG — Nurturing the youngest learners with care and creativity."
        breadcrumb="Pre-Primary Wing"
      />

      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            <Reveal dir="left">
              <div>
                <div
                  className="rounded-2xl flex items-center justify-center mb-8 text-9xl"
                  style={{ background: 'linear-gradient(135deg,#1a4a3a,#0d2a22)', height: 300 }}
                >
                  🌱
                </div>

                {/* Highlights */}
                <div className="rounded-2xl p-6" style={{ background: '#fdfaf5' }}>
                  <h4 className="font-playfair font-bold text-lg mb-4 text-navy">
                    ✅ Wing Highlights
                  </h4>
                  {[
                    'Pre-Nursery: Age 2.5+ as on 31.03.2025',
                    'Nursery: Age 3.5+ as on 31.03.2025',
                    'KG: Age 4.5+ as on 31.03.2025',
                    'Play-based & activity-based learning',
                    'Story-telling, rhymes & creative arts',
                    'Physical education & yoga',
                    'Moral value inculcation',
                    'Qualified & caring teachers',
                  ].map((h) => (
                    <div
                      key={h}
                      className="flex items-center gap-3 py-2.5"
                      style={{ borderBottom: '1px solid #f0f0f0' }}
                    >
                      <span style={{ color: '#c9a84c', fontWeight: 700 }}>›</span>
                      <span className="text-sm text-gray-700">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal dir="right">
              <div>
                <div className="text-gold text-xs font-bold tracking-widest uppercase mb-2">
                  Nursery – KG
                </div>
                <h2
                  className="font-playfair font-black text-navy mb-4"
                  style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', lineHeight: 1.2 }}
                >
                  Where Learning{' '}
                  <span style={{ color: '#c9a84c' }}>Begins with Joy</span>
                </h2>
                <div className="w-14 h-1 rounded-full mb-6" style={{ background: '#c9a84c' }} />

                {[
                  'At Pre-Primary School, our focus is to nurture children step-by-step with sensitivity towards their absorbent mind and stages of development.',
                  'We make our children play, sing, dance, draw, observe, listen to stories, hymns, songs, poems and rhymes. Each activity is carefully designed to stimulate creativity and curiosity.',
                  'Our experienced teachers create a warm and welcoming environment where every child feels safe to explore, question, and discover. Social skills and emotional intelligence are as important to us as academics.',
                  'Value-based education begins from day one. Children learn the importance of sharing, caring, honesty, and respect through everyday interactions and structured activities.',
                ].map((para, i) => (
                  <p key={i} className="text-gray-600 leading-loose mb-4">{para}</p>
                ))}

                <div
                  className="rounded-2xl p-6 mb-6"
                  style={{ background: '#0a1628' }}
                >
                  <h4
                    className="font-bold text-sm mb-3"
                    style={{ color: '#c9a84c' }}
                  >
                    🕐 School Timings
                  </h4>
                  {[
                    ['Morning Assembly', '8:00 AM'],
                    ['Classes Begin', '8:15 AM'],
                    ['School Ends', '2:00 PM'],
                  ].map(([label, time]) => (
                    <div
                      key={label}
                      className="flex justify-between py-2"
                      style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}
                    >
                      <span className="text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>{label}</span>
                      <span className="text-sm font-bold" style={{ color: '#c9a84c' }}>{time}</span>
                    </div>
                  ))}
                </div>

                <Link
                  to="/admission"
                  className="inline-block px-7 py-3 rounded text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  style={{ background: '#c9a84c', color: '#0a1628' }}
                >
                  Enquire for Admission →
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}