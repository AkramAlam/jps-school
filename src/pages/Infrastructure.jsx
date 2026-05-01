import PageWrapper from '../components/PageWrapper'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

const facilities = [
  { emoji: '🔬', title: 'Science Labs', desc: 'Fully equipped Physics, Chemistry & Biology laboratories for hands-on experiments.' },
  { emoji: '💻', title: 'Computer Lab', desc: 'Modern computers with high-speed internet access for digital literacy.' },
  { emoji: '📚', title: 'Library', desc: 'Vast collection of books, magazines, journals and reference materials.' },
  { emoji: '⚽', title: 'Sports Ground', desc: 'Multi-sport facility for cricket, football, athletics and more.' },
  { emoji: '🎨', title: 'Art Room', desc: 'Dedicated studio for visual arts, craft, and creative expression.' },
  { emoji: '🏥', title: 'Medical Room', desc: 'Qualified nurse on campus with first-aid facilities.' },
  { emoji: '🎭', title: 'Multipurpose Hall', desc: 'Spacious hall for assemblies, events, and cultural programs.' },
  { emoji: '🚌', title: 'Transport', desc: 'Safe and reliable school bus service covering major routes.' },
  { emoji: '📷', title: 'CCTV Surveillance', desc: '24/7 campus security monitoring for student safety.' },
  { emoji: '🍽️', title: 'Canteen', desc: 'Hygienic food and healthy snacks available during break time.' },
  { emoji: '🧹', title: 'Clean Washrooms', desc: 'Separate, well-maintained washrooms for boys and girls.' },
  { emoji: '🌳', title: 'Green Campus', desc: 'Eco-friendly, clean, and green environment for healthy learning.' },
]

export default function Infrastructure() {
  return (
    <PageWrapper>
      <PageHero
        title="Infrastructure"
        subtitle="World-class facilities designed to support holistic learning and development."
        breadcrumb="Infrastructure"
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="text-center mb-14">
              <div className="text-gold text-xs font-bold tracking-widest uppercase mb-2">
                Our Facilities
              </div>
              <h2
                className="font-playfair font-black text-navy mb-4"
                style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)' }}
              >
                Built for{' '}
                <span style={{ color: '#c9a84c' }}>Excellence</span>
              </h2>
              <div className="w-14 h-1 bg-gold rounded-full mx-auto mb-4" />
              <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
                Every facility at JPS is carefully designed to provide students
                with the best possible environment for learning, growth, and recreation.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.1}>
                <div
                  className="rounded-2xl p-7 bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-xl group"
                  style={{
                    boxShadow: '0 2px 16px rgba(0,0,0,0.07)',
                    border: '1px solid #f0f0f0',
                    borderTop: '3px solid #c9a84c',
                  }}
                >
                  <div className="text-5xl mb-4 transition-transform duration-300 group-hover:scale-110">
                    {f.emoji}
                  </div>
                  <h3 className="font-playfair font-bold text-xl text-navy mb-2">
                    {f.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}