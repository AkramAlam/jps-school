import PageWrapper from '../components/PageWrapper'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

export default function Chairman() {
  return (
    <PageWrapper>
      <PageHero
        title="Chairman's Message"
        breadcrumb="Chairman's Message"
      />

      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">

              {/* ── Photo Side ── */}
              <div className="text-center">
                <div
                  className="w-44 h-44 rounded-full mx-auto mb-6 flex items-center justify-center text-7xl"
                  style={{ background: 'linear-gradient(135deg,#0a1628,#1a2f52)' }}
                >
                  👨‍💼
                </div>
                <h3
                  className="font-playfair font-bold text-2xl mb-1"
                  style={{ color: '#0a1628' }}
                >
                  Jai Prakash Choudhary
                </h3>
                <p
                  className="text-sm font-bold uppercase tracking-widest mt-1"
                  style={{ color: '#c9a84c' }}
                >
                  Chairman
                </p>

                {/* Divider */}
                <div
                  className="w-12 h-0.5 mx-auto my-4 rounded-full"
                  style={{ background: '#c9a84c' }}
                />

                {/* Quote card */}
                <div
                  className="rounded-xl p-5 text-left"
                  style={{ background: '#fdfaf5', borderLeft: '3px solid #c9a84c' }}
                >
                  <p className="text-sm italic text-gray-600 leading-relaxed">
                    "Success is always a journey, never a destination."
                  </p>
                </div>

                {/* Contact */}
                <div
                  className="mt-5 rounded-xl p-4"
                  style={{ background: '#0a1628' }}
                >
                  <p
                    className="text-xs font-bold uppercase tracking-widest mb-2"
                    style={{ color: '#c9a84c' }}
                  >
                    Get in Touch
                  </p>
                  
                  <a
                    href="tel:+918595253593"
                    className="text-sm block"
                    style={{ color: 'rgba(255,255,255,0.75)' }}
                  >
                    +91 85952 53593
                  </a>
                  
                  <a
                    href="mailto:info@jpsfaridabad.com"
                    className="text-sm block mt-1"
                    style={{ color: 'rgba(255,255,255,0.75)' }}
                  >
                    info@jpsfaridabad.com
                  </a>
                </div>
              </div>

              {/* ── Message Side ── */}
              <div className="lg:col-span-2">
                <div className="text-gold text-xs font-bold tracking-widest uppercase mb-2">
                  From the Chairman's Desk
                </div>
                <h2
                  className="font-playfair font-black text-navy mb-4"
                  style={{ fontSize: 'clamp(1.6rem,3vw,2.4rem)', lineHeight: 1.2 }}
                >
                  Education is the{' '}
                  <span style={{ color: '#c9a84c' }}>Real Treasure</span>
                </h2>
                <div
                  className="w-14 h-1 rounded-full mb-6"
                  style={{ background: '#c9a84c' }}
                />

                {[
                  'Jaypee Public School has a rich experience to its credit in handling the educational needs of thousands of learners. Education is the best gift one can give to a child, and our school aims at preparing the next generation for nation building.',
                  'We believe in providing a platform to give free expression to their thoughts, hopes, and aspirations. The school will continue to strive to achieve its motto: "Education is the Real Treasure."',
                  'The school has highly qualified, competent and experienced staff. At every step, teachers teach through various teaching aids. Activity-based programmes like Show and Tell, extempore, debates and quizzes are organised at regular intervals.',
                  'Looking at the outstanding achievements of our students and the dedication and dynamism of the staff of JPS, I am sure our students will leave no stone unturned to meet new challenges in their pursuit of excellence.',
                ].map((para, i) => (
                  <p key={i} className="text-gray-600 leading-loose mb-5">
                    {para}
                  </p>
                ))}

                {/* Highlighted quote */}
                <div
                  className="mt-6 rounded-2xl p-7"
                  style={{ background: '#0a1628' }}
                >
                  <div
                    className="text-4xl mb-3 opacity-30 font-playfair"
                    style={{ color: '#c9a84c' }}
                  >
                    "
                  </div>
                  <p
                    className="font-playfair italic text-lg leading-relaxed"
                    style={{ color: '#c9a84c' }}
                  >
                    Looking at the outstanding achievements of our students,
                    I am confident that JPS students will always strive for
                    excellence and make us proud.
                  </p>
                  <div
                    className="mt-4 pt-4 flex items-center gap-3"
                    style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}
                  >
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-lg flex-shrink-0"
                      style={{ background: 'rgba(201,168,76,0.15)' }}
                    >
                      👨‍💼
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">
                        Jai Prakash Choudhary
                      </div>
                      <div className="text-xs" style={{ color: '#c9a84c' }}>
                        Chairman, Jaypee Public School
                      </div>
                    </div>
                  </div>
                </div>

                {/* Key points */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    ['🎯', 'Nation Building', "Preparing students to contribute to India's growth"],
                    ['💡', 'Free Expression', 'Platform for thoughts, hopes & aspirations'],
                    ['📚', 'Quality Education', 'Best gift one can give to a child'],
                    ['🏆', 'Excellence', 'Striving to meet new challenges every day'],
                  ].map(([emoji, title, desc]) => (
                    <div
                      key={title}
                      className="flex gap-3 p-4 rounded-xl transition-all duration-300 hover:-translate-y-1"
                      style={{ background: '#fdfaf5', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}
                    >
                      <span className="text-2xl flex-shrink-0">{emoji}</span>
                      <div>
                        <div className="font-semibold text-sm text-navy">
                          {title}
                        </div>
                        <div className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                          {desc}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </Reveal>
        </div>
      </section>
    </PageWrapper>
  )
}