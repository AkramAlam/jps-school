import { Link } from 'react-router-dom'
import PageWrapper from '../components/PageWrapper'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

export default function Middle() {
  return (
    <PageWrapper>
      <PageHero
        title="Middle Wing"
        subtitle="Class VI to VIII — Expanding horizons through comprehensive academics."
        breadcrumb="Middle Wing"
      />

      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            <Reveal dir="left">
              <div>
                <div
                  className="rounded-2xl flex items-center justify-center mb-8 text-9xl"
                  style={{ background: 'linear-gradient(135deg,#4a1a2a,#2a0a14)', height: 300 }}
                >
                  🔬
                </div>
                <div className="rounded-2xl p-6" style={{ background: '#fdfaf5' }}>
                  <h4 className="font-playfair font-bold text-lg mb-4 text-navy">
                    ✅ Wing Highlights
                  </h4>
                  {[
                    'Comprehensive CBSE curriculum',
                    'Science & Technology focus',
                    'Language skills enhancement',
                    'Mathematics & logical thinking',
                    'Debate & quiz competitions',
                    'Career counselling begins',
                    'Co-curricular activities',
                    'Seminars & workshops',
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
                  Class VI – VIII
                </div>
                <h2
                  className="font-playfair font-black text-navy mb-4"
                  style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', lineHeight: 1.2 }}
                >
                  Expanding{' '}
                  <span style={{ color: '#c9a84c' }}>Academic Horizons</span>
                </h2>
                <div className="w-14 h-1 rounded-full mb-6" style={{ background: '#c9a84c' }} />

                {[
                  'The Middle Wing curriculum ensures special inputs for students in all fields — from Languages, Mathematics, Science and Technology to Arts and Social Science.',
                  'Show & Tell, extempore, debates, and quizzes are organised at regular intervals. Teachers are motivated through seminars and workshops to bring the best out of every student.',
                  'This is a critical phase where students begin developing their identity and interests. Our teachers act as mentors who guide students to discover their strengths and passions.',
                  'Career awareness programs are introduced at this stage to help students make informed decisions about their future academic streams.',
                ].map((para, i) => (
                  <p key={i} className="text-gray-600 leading-loose mb-4">{para}</p>
                ))}

                <div className="grid grid-cols-2 gap-4 mb-6">
                  {[
                    ['📖', 'Languages'],
                    ['🔢', 'Mathematics'],
                    ['🔬', 'Science'],
                    ['🌍', 'Social Science'],
                    ['💻', 'Computer Science'],
                    ['🎨', 'Art & Craft'],
                  ].map(([icon, subj]) => (
                    <div
                      key={subj}
                      className="flex items-center gap-3 p-4 rounded-xl"
                      style={{ background: '#fdfaf5', borderLeft: '3px solid #c9a84c' }}
                    >
                      <span className="text-2xl">{icon}</span>
                      <span className="text-sm font-semibold text-navy">{subj}</span>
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