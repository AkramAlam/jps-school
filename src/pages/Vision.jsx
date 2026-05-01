import PageWrapper from '../components/PageWrapper'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

export default function Vision() {
  return (
    <PageWrapper>
      <PageHero
        title="Vision & Mission"
        subtitle="Our guiding philosophy that shapes every decision we make at JPS."
        breadcrumb="Vision & Mission"
      />

      {/* ── Vision & Mission ── */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">

            <Reveal dir="left">
              <div
                className="rounded-2xl p-10 h-full"
                style={{ background: '#0a1628' }}
              >
                <div className="text-6xl mb-5">👁️</div>
                <h2
                  className="font-playfair font-bold text-3xl mb-4"
                  style={{ color: '#c9a84c' }}
                >
                  Our Vision
                </h2>
                <div
                  className="w-12 h-0.5 mb-6"
                  style={{ background: '#c9a84c' }}
                />
                <p
                  className="leading-loose text-base"
                  style={{ color: 'rgba(255,255,255,0.8)' }}
                >
                  To develop well-balanced personalities with an amalgamation of
                  the East and the West — students who are academically excellent,
                  morally strong, socially responsible, and globally competitive.
                  We envision a school that is a centre of excellence, fostering
                  creativity, critical thinking, and holistic development in
                  every child.
                </p>
              </div>
            </Reveal>

            <Reveal dir="right">
              <div
                className="rounded-2xl p-10 h-full"
                style={{ background: '#1a4a3a' }}
              >
                <div className="text-6xl mb-5">🎯</div>
                <h2
                  className="font-playfair font-bold text-3xl mb-4"
                  style={{ color: '#c9a84c' }}
                >
                  Our Mission
                </h2>
                <div
                  className="w-12 h-0.5 mb-6"
                  style={{ background: '#c9a84c' }}
                />
                <p
                  className="leading-loose text-base"
                  style={{ color: 'rgba(255,255,255,0.8)' }}
                >
                  Imparting value-based education is our motto. We aim to provide
                  every student the right platform — irrespective of caste or
                  religion — to express their thoughts, hopes, and aspirations.
                  Our mission is to build confident, socially responsible, and
                  well-rounded individuals guided by our expert and dedicated faculty.
                </p>
              </div>
            </Reveal>
          </div>

          {/* ── Motto ── */}
          <Reveal>
            <div
              className="rounded-2xl p-10 text-center mb-10"
              style={{ background: 'linear-gradient(135deg,#c9a84c,#a07a2a)' }}
            >
              <div className="text-5xl mb-4">📜</div>
              <h3
                className="font-playfair font-black text-3xl mb-2"
                style={{ color: '#0a1628' }}
              >
                Our Motto
              </h3>
              <p
                className="font-playfair italic text-2xl font-bold"
                style={{ color: '#0a1628' }}
              >
                "Education is the Real Treasure"
              </p>
              <p
                className="text-sm mt-3 max-w-xl mx-auto"
                style={{ color: 'rgba(10,22,40,0.7)' }}
              >
                Education survives and emerges where everything else fails.
                It is a priceless gift of wisdom — more precious than any
                materialistic gain.
              </p>
            </div>
          </Reveal>

          {/* ── Core Values ── */}
          <Reveal>
            <div
              className="rounded-2xl p-10"
              style={{ background: '#fdfaf5' }}
            >
              <div className="text-center mb-8">
                <h3
                  className="font-playfair font-bold text-2xl text-navy mb-2"
                >
                  Our Core Values
                </h3>
                <div
                  className="w-14 h-1 bg-gold rounded-full mx-auto"
                />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                {[
                  ['🧠', 'Academic Excellence', 'Highest standards in every subject'],
                  ['❤️', 'Moral Values', 'Character building from day one'],
                  ['🤝', 'Social Responsibility', 'Caring citizens of tomorrow'],
                  ['🌍', 'Global Outlook', 'Ready for a connected world'],
                  ['🎨', 'Creativity', 'Innovation in thought and action'],
                  ['💪', 'Discipline', 'Structure that enables freedom'],
                  ['🕊️', 'Integrity', 'Honesty in all we do'],
                  ['🔬', 'Innovation', 'Curious minds, bold ideas'],
                ].map(([emoji, value, desc]) => (
                  <div
                    key={value}
                    className="text-center p-5 rounded-xl bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-lg group"
                    style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}
                  >
                    <div className="text-3xl mb-2 transition-transform duration-300 group-hover:scale-110">
                      {emoji}
                    </div>
                    <div className="text-sm font-bold text-navy mb-1">{value}</div>
                    <div className="text-xs text-gray-400 leading-relaxed">{desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* ── Approach ── */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                emoji: '🌱',
                title: 'Holistic Development',
                desc: 'We focus on the mental, physical, and spiritual potential of each child. Ample opportunities are provided for complete growth in a nurturing environment.',
                bg: '#1a4a3a',
              },
              {
                emoji: '🤝',
                title: 'Inclusive Education',
                desc: 'Education is the right of every child irrespective of caste and religion. JPS welcomes all students to harness their capabilities and potential.',
                bg: '#1a2f52',
              },
              {
                emoji: '💡',
                title: 'Value-Based Learning',
                desc: 'We harmoniously blend formal with informal learning. The art of instruction here is extremely suitable, delicate, and practiced effortlessly.',
                bg: '#4a1a2a',
              },
            ].map((card) => (
              <Reveal key={card.title}>
                <div
                  className="rounded-2xl p-8 h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                  style={{ background: card.bg }}
                >
                  <div className="text-4xl mb-4">{card.emoji}</div>
                  <h4
                    className="font-playfair font-bold text-xl mb-3"
                    style={{ color: '#c9a84c' }}
                  >
                    {card.title}
                  </h4>
                  <p
                    className="text-sm leading-loose"
                    style={{ color: 'rgba(255,255,255,0.75)' }}
                  >
                    {card.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </section>
    </PageWrapper>
  )
}