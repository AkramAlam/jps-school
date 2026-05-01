import PageWrapper from '../components/PageWrapper'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

export default function Fees() {
  const classes = [
    { emoji: '🌱', cls: 'Pre-Nursery and Nursery', age: 'Age 2.5 to 3.5 years', bg: '#1a4a3a' },
    { emoji: '📖', cls: 'KG and Class I', age: 'Age 4.5 to 5.5 years', bg: '#1a2f52' },
    { emoji: '📚', cls: 'Class II to V Primary', age: 'Age group as per DOB', bg: '#4a1a2a' },
    { emoji: '🎓', cls: 'Class VI to XII', age: 'Middle and Senior Wing', bg: '#3a2a0a' },
  ]

  const points = [
    'Admission is granted on first come first serve basis',
    'Fee to be paid within 3 working days of admission grant',
    'Fee receipt must be kept safely for future reference',
    'Parents can visit school office Monday to Saturday 8 AM to 2 PM',
    'For fee related queries call 91-85952-53593',
  ]

  return (
    <PageWrapper>
      <PageHero
        title="Fee Structure"
        subtitle="Transparent and affordable fee structure for quality education."
        breadcrumb="Fee Structure"
      />

      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">

          <Reveal>
            <div
              className="rounded-2xl p-10 text-center mb-10"
              style={{ background: '#0a1628' }}
            >
              <div className="text-6xl mb-5">💰</div>

              <h2 className="font-playfair font-bold text-2xl text-white mb-3">
                Fee Details Available at School
              </h2>

              <p
                className="mb-6"
                style={{ color: 'rgba(255,255,255,0.7)' }}
              >
                For the complete fee structure please visit the school office.
                Parents can visit on all working days between 8 AM to 2 PM.
              </p>

              <a
                href="tel:+918595253593"
                className="inline-block px-7 py-3 rounded text-xs font-bold uppercase tracking-wider"
                style={{ background: '#c9a84c', color: '#0a1628' }}
              >
                Call for Fee Details
              </a>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
            {classes.map((item) => (
              <Reveal key={item.cls}>
                <div
                  className="rounded-xl p-6 flex items-center gap-5"
                  style={{ background: item.bg }}
                >
                  <div className="text-4xl">{item.emoji}</div>
                  <div>
                    <div className="font-bold text-white">{item.cls}</div>
                    <div
                      className="text-sm mt-0.5"
                      style={{ color: 'rgba(255,255,255,0.6)' }}
                    >
                      {item.age}
                    </div>
                    <div
                      className="text-xs font-bold mt-1.5 uppercase tracking-wider"
                      style={{ color: '#c9a84c' }}
                    >
                      Contact school for details
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div
              className="rounded-2xl p-8"
              style={{ background: '#fdfaf5' }}
            >
              <h3 className="font-playfair font-bold text-xl text-navy mb-4">
                Payment Information
              </h3>
              {points.map((point) => (
                <div
                  key={point}
                  className="flex gap-3 py-2.5"
                  style={{ borderBottom: '1px dashed rgba(201,168,76,0.3)' }}
                >
                  <span style={{ color: '#c9a84c' }}>✓</span>
                  <span className="text-sm text-gray-700">{point}</span>
                </div>
              ))}
            </div>
          </Reveal>

        </div>
      </section>
    </PageWrapper>
  )
}
