import PageWrapper from '../components/PageWrapper'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

export default function Principal() {
  return (
    <PageWrapper>
      <PageHero
        title="Principal's Message"
        breadcrumb="Principal's Message"
      />

      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">

              {/* ── Photo Side ── */}
              <div className="text-center">
                <div
                  className="w-44 h-44 rounded-full mx-auto mb-6 flex items-center justify-center text-7xl"
                  style={{ background: 'linear-gradient(135deg,#c9a84c,#a07a2a)' }}
                >
                  👩‍🏫
                </div>
                <h3
                  className="font-playfair font-bold text-2xl mb-1"
                  style={{ color: '#0a1628' }}
                >
                  Pooja Kumar
                </h3>
                <p
                  className="text-sm font-bold uppercase tracking-widest mt-1"
                  style={{ color: '#c9a84c' }}
                >
                  Principal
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
                    "A school is a world in miniature where one receives
                    training for life."
                  </p>
                </div>

                {/* Values */}
                <div className="mt-5 space-y-2">
                  {[
                    ['❓', 'Questions above answers'],
                    ['🎨', 'Creativity above facts'],
                    ['🌟', 'Individuality above performance'],
                  ].map(([emoji, text]) => (
                    <div
                      key={text}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm"
                      style={{ background: '#0a1628', color: 'rgba(255,255,255,0.8)' }}
                    >
                      <span>{emoji}</span>
                      <span>{text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── Message Side ── */}
              <div className="lg:col-span-2">
                <div className="text-gold text-xs font-bold tracking-widest uppercase mb-2">
                  From the Principal's Desk
                </div>
                <h2
                  className="font-playfair font-black text-navy mb-4"
                  style={{ fontSize: 'clamp(1.6rem,3vw,2.4rem)', lineHeight: 1.2 }}
                >
                  Learning as a{' '}
                  <span style={{ color: '#c9a84c' }}>Natural Process</span>
                </h2>
                <div
                  className="w-14 h-1 rounded-full mb-6"
                  style={{ background: '#c9a84c' }}
                />

                {[
                  'A school is always a "world in miniature" where one receives training for life — where effective, meaningful, and joyful learning takes place. Here students begin to learn lessons of life, to accept challenges, face competitions, and rejoice at victory and triumph.',
                  'As the heart of the school, I envisage learning as a natural process. I value questions above answers, creativity above fact, individuality above performance.',
                  'I wish that my learners would remain seekers of knowledge, motivated by curiosity and a growing sense of wonder — to cultivate healthy attitudes and traits in order to blossom in an air of trusted independence.',
                  'Every child who walks through our doors is unique, gifted, and full of potential. My role, and the role of every teacher here, is to discover that potential and give it wings to fly.',
                ].map((para, i) => (
                  <p key={i} className="text-gray-600 leading-loose mb-5">
                    {para}
                  </p>
                ))}

                {/* Highlighted quote */}
                <div
                  className="mt-6 rounded-2xl p-7"
                  style={{ background: 'linear-gradient(135deg,#c9a84c,#a07a2a)' }}
                >
                  <div
                    className="text-4xl mb-3 opacity-30 font-playfair"
                    style={{ color: '#0a1628' }}
                  >
                    "
                  </div>
                  <p
                    className="font-playfair italic text-lg leading-relaxed"
                    style={{ color: '#0a1628' }}
                  >
                    I wish my learners remain seekers of knowledge, motivated
                    by curiosity and a growing sense of wonder — blossoming
                    in an air of trusted independence.
                  </p>
                  <div
                    className="mt-4 pt-4 flex items-center gap-3"
                    style={{ borderTop: '1px solid rgba(10,22,40,0.15)' }}
                  >
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-lg flex-shrink-0"
                      style={{ background: 'rgba(10,22,40,0.15)' }}
                    >
                      👩‍🏫
                    </div>
                    <div>
                      <div
                        className="text-sm font-bold"
                        style={{ color: '#0a1628' }}
                      >
                        Pooja Kumar
                      </div>
                      <div
                        className="text-xs"
                        style={{ color: 'rgba(10,22,40,0.7)' }}
                      >
                        Principal, Jaypee Public School
                      </div>
                    </div>
                  </div>
                </div>

                {/* Teaching philosophy */}
                <div className="mt-6">
                  <h4 className="font-playfair font-bold text-lg text-navy mb-4">
                    Our Teaching Philosophy
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      ['🧠', 'Child-Centred Learning', 'Every child learns differently — we adapt to each one'],
                      ['💬', 'Open Communication', 'Questions are celebrated, not discouraged'],
                      ['🌱', 'Holistic Growth', 'Academic, emotional, and social development together'],
                      ['🤝', 'Community & Care', 'A safe, inclusive, and nurturing school environment'],
                    ].map(([emoji, title, desc]) => (
                      <div
                        key={title}
                        className="flex gap-3 p-4 rounded-xl transition-all duration-300 hover:-translate-y-1"
                        style={{ background: '#fdfaf5', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}
                      >
                        <span className="text-2xl flex-shrink-0">{emoji}</span>
                        <div>
                          <div className="font-semibold text-sm text-navy">{title}</div>
                          <div className="text-xs text-gray-500 mt-0.5 leading-relaxed">{desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageWrapper>
  )
}