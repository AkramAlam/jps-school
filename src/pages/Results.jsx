import PageWrapper from '../components/PageWrapper'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

export default function Results() {
  return (
    <PageWrapper>
      <PageHero
        title="Academic Results"
        subtitle="Our students consistently achieve excellence in CBSE board examinations."
        breadcrumb="Academic Results"
      />

      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              ['🏆', '100%', 'Pass Percentage'],
              ['⭐', '95%+', 'Students in First Division'],
              ['📚', '15+', 'Top Scorers Annually'],
            ].map(([icon, num, label]) => (
              <Reveal key={label}>
                <div
                  className="text-center rounded-2xl p-8"
                  style={{ background: '#0a1628' }}
                >
                  <div className="text-4xl mb-3">{icon}</div>
                  <div
                    className="font-playfair font-black text-4xl mb-2"
                    style={{ color: '#c9a84c' }}
                  >
                    {num}
                  </div>
                  <div className="text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>
                    {label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="rounded-2xl p-8 mb-8" style={{ background: '#fdfaf5' }}>
              <h3 className="font-playfair font-bold text-2xl text-navy mb-4">
                📢 Result Announcement
              </h3>
              <div className="w-14 h-1 rounded-full mb-5" style={{ background: '#c9a84c' }} />
              <p className="text-gray-600 leading-loose mb-4">
                Annual results for Session 2024–25 will be announced on{' '}
                <strong>30th March 2025</strong>. Parents are requested to visit
                the school on that day to collect their ward's progress report.
              </p>
              <p className="text-gray-600 leading-loose">
                Our students have consistently performed well in CBSE board
                examinations, with many students scoring above 90% in their
                respective streams. We take pride in the hard work of our
                students and the dedication of our faculty.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="rounded-2xl p-8" style={{ background: '#0a1628' }}>
              <h3
                className="font-playfair font-bold text-xl mb-5"
                style={{ color: '#c9a84c' }}
              >
                🎯 Our Academic Approach
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  ['📝', 'Regular unit tests & assessments'],
                  ['👩‍🏫', 'Personalised attention to each student'],
                  ['📚', 'Comprehensive study material'],
                  ['🧑‍💻', 'Smart class & digital learning'],
                  ['🤝', 'Parent-teacher collaboration'],
                  ['💡', 'Concept-based teaching methodology'],
                ].map(([icon, text]) => (
                  <div key={text} className="flex items-center gap-3">
                    <span className="text-xl">{icon}</span>
                    <span className="text-sm" style={{ color: 'rgba(255,255,255,0.8)' }}>
                      {text}
                    </span>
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