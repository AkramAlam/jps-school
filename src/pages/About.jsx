import PageWrapper from '../components/PageWrapper'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

export default function Vision() {
  return (
    <PageWrapper>
      <PageHero
        title="Vision & Mission"
        subtitle="Our guiding philosophy that shapes every decision we make."
        breadcrumb="Vision & Mission"
      />

      {/* Vision & Mission cards */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">

            <Reveal dir="left">
              <div
                className="rounded-2xl p-10 h-full"
                style={{ background: '#0a1628' }}
              >
                <div className="text-6xl mb-6">👁️</div>
                <h2
                  className="font-playfair font-bold text-3xl mb-4"
                  style={{ color: '#c9a84c' }}
                >
                  Our Vision
                </h2>
                <div className="w-12 h-0.5 mb-6" style={{ background: '#c9a84c' }} />
                <p className="leading-loose" style={{ color: 'rgba(255,255,255,0.8)' }}>
                  To develop well-balanced personalities with an amalgamation of
                  the East and the West — students who are academically excellent,
                  morally strong, socially responsible, and globally competitive.
                  We envision a school that is a centre of excellence, fostering
                  creativity, critical thinking, and holistic development.
                </p>
              </div>
            </Reveal>

            <Reveal dir="right">
              <div
                className="rounded-2xl p-10 h-full"
                style={{ background: '#1a4a3a' }}
              >
                <div className="text-6xl mb-6">🎯</div>
                <h2
                  className="font-playfair font-bold text-3xl mb-4"
                  style={{ color: '#c9a84c' }}
                >
                  Our Mission
                </h2>
                <div className="w-12 h-0.5 mb-6" style={{ background: '#c9a84c' }} />
                <p className="leading-loose" style={{ color: 'rgba(255,255,255,0.8)' }}>
                  Imparting value-based education is our motto. We aim to provide
                  every student the right platform — irrespective of caste or
                  religion — to express their thoughts, hopes, and aspirations.
                  Our mission is to build confident, socially responsible, and
                  well-rounded individuals guided by expert faculty.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Core Values */}
          <Reveal>
            <div
              className="rounded-2xl p-10"
              style={{ background: '#fdfaf5' }}
            >
              <h3
                className="font-playfair font-bold text-2xl text-center mb-2 text-navy"
              >
                Our Core Values
              </h3>
              <div className="w-14 h-1 bg-gold rounded-full mx-auto mb-8" />
              <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                {[
                  ['🧠', 'Academic Excellence'],
                  ['❤️', 'Moral Values'],
                  ['🤝', 'Social Responsibility'],
                  ['🌍', 'Global Outlook'],
                  ['🎨', 'Creativity'],
                  ['💪', 'Discipline'],
                  ['🕊️', 'Integrity'],
                  ['🔬', 'Innovation'],
                ].map(([emoji, value]) => (
                  <div
                    key={value}
                    className="text-center p-5 rounded-xl bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                    style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}
                  >
                    <div className="text-3xl mb-2">{emoji}</div>
                    <div className="text-sm font-semibold text-navy">{value}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageWrapper>
  )
}