import { Link } from 'react-router-dom'
import PageWrapper from '../components/PageWrapper'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

export default function Primary() {
  return (
    <PageWrapper>
      <PageHero
        title="Primary Wing"
        subtitle="Class I to V — Building strong foundations for lifelong learning."
        breadcrumb="Primary Wing"
      />

      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            <Reveal dir="left">
              <div>
                <div
                  className="rounded-2xl flex items-center justify-center mb-8 text-9xl"
                  style={{ background: 'linear-gradient(135deg,#1a2f52,#0a1628)', height: 300 }}
                >
                  📖
                </div>
                <div className="rounded-2xl p-6" style={{ background: '#fdfaf5' }}>
                  <h4 className="font-playfair font-bold text-lg mb-4 text-navy">
                    ✅ Wing Highlights
                  </h4>
                  {[
                    'Class I: Age 5.5+ as on 31.03.2025',
                    'Strong foundational academics',
                    'Activity-based & experiential learning',
                    'Language development programs',
                    'Mathematics & logical reasoning',
                    'Regular assessments & feedback',
                    'Extracurricular integration',
                    'Show & Tell, debates & quizzes',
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
                  Class I – V
                </div>
                <h2
                  className="font-playfair font-black text-navy mb-4"
                  style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', lineHeight: 1.2 }}
                >
                  Building the{' '}
                  <span style={{ color: '#c9a84c' }}>Foundation of Excellence</span>
                </h2>
                <div className="w-14 h-1 rounded-full mb-6" style={{ background: '#c9a84c' }} />

                {[
                  'Education is a lifelong journey and the school realizes the importance of a good start. It is here in the Primary Wing that the foundation for a love of learning is built strong.',
                  'The primary curriculum emphasises experiential learning, conceptual clarity, and development of core skills in Languages, Mathematics, Science, and Social Studies.',
                  'Our teachers are trained to identify the unique learning style of each child and adapt their teaching accordingly. Regular parent-teacher meetings ensure every child progresses at the right pace.',
                  'Activity-based programmes like Show & Tell, extempore, debates, and quizzes are organised at regular intervals to build confidence and communication skills.',
                ].map((para, i) => (
                  <p key={i} className="text-gray-600 leading-loose mb-4">{para}</p>
                ))}

                <div className="grid grid-cols-2 gap-4 mb-6">
                  {[
                    ['📖', 'English & Hindi'],
                    ['🔢', 'Mathematics'],
                    ['🌍', 'Social Studies'],
                    ['🔬', 'General Science'],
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