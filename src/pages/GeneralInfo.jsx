import PageWrapper from '../components/PageWrapper'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

export default function GeneralInfo() {
  return (
    <PageWrapper>
      <PageHero
        title="General Information"
        subtitle="Everything you need to know about Jaypee Public School."
        breadcrumb="General Information"
      />

      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {[
              {
                icon: '🕐',
                title: 'School Timings',
                items: [
                  ['Morning Assembly', '8:00 AM'],
                  ['Classes Begin', '8:15 AM'],
                  ['School Ends', '2:00 PM'],
                  ['Office Hours', '8:00 AM – 4:00 PM'],
                ],
              },
              {
                icon: '📅',
                title: 'Academic Session',
                items: [
                  ['Session Duration', 'April to March'],
                  ['Admission Starts', 'January onwards'],
                  ['Summer Break', 'May – June'],
                  ['Winter Break', 'December'],
                ],
              },
              {
                icon: '🏫',
                title: 'School Details',
                items: [
                  ['Medium', 'English Medium'],
                  ['Type', 'Co-educational'],
                  ['Board', 'CBSE Affiliated'],
                  ['Classes', 'Pre-Nursery to Class XII'],
                ],
              },
              {
                icon: '📞',
                title: 'Contact Details',
                items: [
                  ['Phone 1', '+91 85952 53593'],
                  ['Phone 2', '+91 98917 48855'],
                  ['Email', 'info@jpsfaridabad.com'],
                  ['Website', 'www.jpsfaridabad.com'],
                ],
              },
              {
                icon: '📍',
                title: 'Address',
                items: [
                  ['Street', 'Surya Vihar Part III'],
                  ['Area', 'Sehatpur'],
                  ['City', 'Faridabad'],
                  ['State/PIN', 'Haryana – 121013'],
                ],
              },
              {
                icon: '🏛️',
                title: 'Management',
                items: [
                  ['Society', 'JAM Udhar Sewa Samiti'],
                  ['Chairman', 'Jai Prakash Choudhary'],
                  ['Principal', 'Pooja Kumar'],
                  ['Est. Year', '2010'],
                ],
              },
            ].map((card) => (
              <Reveal key={card.title}>
                <div
                  className="rounded-2xl p-7"
                  style={{
                    background: '#fdfaf5',
                    borderLeft: '4px solid #c9a84c',
                    boxShadow: '0 2px 16px rgba(0,0,0,0.05)',
                  }}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-2xl">{card.icon}</span>
                    <h3 className="font-playfair font-bold text-xl text-navy">
                      {card.title}
                    </h3>
                  </div>
                  {card.items.map(([label, value]) => (
                    <div
                      key={label}
                      className="flex justify-between py-2.5"
                      style={{ borderBottom: '1px dashed rgba(201,168,76,0.3)' }}
                    >
                      <span className="text-sm text-gray-500">{label}</span>
                      <span className="text-sm font-semibold text-navy text-right">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}