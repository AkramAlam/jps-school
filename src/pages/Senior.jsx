import { Link } from 'react-router-dom'
import PageWrapper from '../components/PageWrapper'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

export default function Senior() {
  return (
    <PageWrapper>
      <PageHero
        title="Senior Wing"
        subtitle="Class IX to XII — Preparing students to excel in a competitive world."
        breadcrumb="Senior Wing"
      />

      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            <Reveal dir="left">
              <div>
                <div
                  className="rounded-2xl flex items-center justify-center mb-8 text-9xl"
                  style={{ background: 'linear-gradient(135deg,#3a2a0a,#1a1200)', height: 300 }}
                >
                  🎓
                </div>
                <div className="rounded-2xl p-6" style={{ background: '#fdfaf5' }}>
                  <h4 className="font-playfair font-bold text-lg mb-4 text-navy">
                    ✅ Wing Highlights
                  </h4>
                  {[
                    'Class IX – XII (CBSE Board)',
                    'Science, Commerce & Humanities streams',
                    'Board exam preparation',
                    'Career counselling & guidance',
                    'Competitive exam coaching support',
                    'Leadership development programs',
                    'Seminars & guest lectures',
                    'College application guidance',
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
                  Class IX – XII
                </div>
                <h2
                  className="font-playfair font-black text-navy mb-4"
                  style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', lineHeight: 1.2 }}
                >
                  Striving for{' '}
                  <span style={{ color: '#c9a84c' }}>True Excellence</span>
                </h2>
                <div className="w-14 h-1 rounded-full mb-6" style={{ background: '#c9a84c' }} />

                {[
                  'The Senior Wing strives to maintain excellence in academics to enable students to stand at par in today\'s competitive world. Our CBSE curriculum prepares students for board exams and beyond.',
                  'Students can choose from Science, Commerce, or Humanities streams based on their interests and career aspirations. Expert faculty members guide each student through this important phase.',
                  'Beyond academics, we focus on leadership, communication, and life skills. Regular seminars, workshops, and guest lectures expose students to the real world and inspire them to aim high.',
                  'Our track record of board exam results speaks for itself — students from JPS consistently achieve distinction and go on to top colleges across India.',
                ].map((para, i) => (
                  <p key={i} className="text-gray-600 leading-loose mb-4">{para}</p>
                ))}

                {/* Streams */}
                <div className="space-y-3 mb-6">
                  {[
                    { stream: 'Science Stream', subjects: 'Physics, Chemistry, Biology/Math, English', color: '#1a4a3a', emoji: '🔬' },
                    { stream: 'Commerce Stream', subjects: 'Accountancy, Business Studies, Economics, English', color: '#1a2f52', emoji: '📊' },
                    { stream: 'Humanities Stream', subjects: 'History, Geography, Political Science, English', color: '#4a1a2a', emoji: '📖' },
                  ].map((s) => (
                    <div
                      key={s.stream}
                      className="flex items-center gap-4 p-4 rounded-xl"
                      style={{ background: s.color }}
                    >
                      <span className="text-3xl">{s.emoji}</span>
                      <div>
                        <div className="font-bold text-sm text-white">{s.stream}</div>
                        <div className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.65)' }}>{s.subjects}</div>
                      </div>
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