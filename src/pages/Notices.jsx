import PageWrapper from '../components/PageWrapper'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

const notices = [
  {
    date: 'Apr 2025',
    tag: '🔴 Important',
    tagColor: '#fee2e2',
    tagText: '#dc2626',
    title: 'Registration Open for Session 2025–2026',
    desc: 'Parents can register their ward online or offline by visiting the school. Admission is on first-come-first-serve basis till availability of seats.',
  },
  {
    date: 'Mar 2025',
    tag: '📊 Results',
    tagColor: '#e0f2fe',
    tagText: '#0369a1',
    title: 'Annual Results 2024–25',
    desc: 'Annual result will be announced on 30th March 2025. Parents are requested to collect the progress report from school on that day.',
  },
  {
    date: 'Mar 2025',
    tag: '🥋 Sports',
    tagColor: '#f0fdf4',
    tagText: '#16a34a',
    title: 'Free Karate & Taekwondo Classes',
    desc: 'Karate and Taekwondo classes are completely free for all JPS students. Interested students should register at the school office immediately.',
  },
  {
    date: 'Feb 2025',
    tag: '🌟 New',
    tagColor: '#fefce8',
    tagText: '#ca8a04',
    title: 'Introducing Pre-Nursery Wing',
    desc: 'We are excited to announce the launch of our new Pre-Nursery Wing for children aged 2.5+. Limited seats available.',
  },
  {
    date: 'Jan 2025',
    tag: '⚽ Events',
    tagColor: '#f5f3ff',
    tagText: '#7c3aed',
    title: 'Annual Sports Day 2025',
    desc: 'Annual Sports Day will be celebrated with full enthusiasm and energy. Parents are cordially invited to witness the event.',
  },
  {
    date: 'Dec 2024',
    tag: '🎭 Cultural',
    tagColor: '#fff7ed',
    tagText: '#c2410c',
    title: 'Annual Cultural Function',
    desc: 'The Annual Cultural Function was a grand success. Students displayed their talent in dance, music, drama, and various art forms.',
  },
]

export default function Notices() {
  return (
    <PageWrapper>
      <PageHero
        title="Notice Board"
        subtitle="Stay updated with the latest announcements and news from Jaypee Public School."
        breadcrumb="Notice Board"
      />

      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="space-y-5">
            {notices.map((notice, i) => (
              <Reveal key={i} delay={i * 0.07}>
                <div
                  className="flex gap-6 p-7 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  style={{ background: '#fdfaf5', borderLeft: '4px solid #c9a84c' }}
                >
                  {/* Date */}
                  <div
                    className="text-center flex-shrink-0 pt-1"
                    style={{ minWidth: 64 }}
                  >
                    <div
                      className="text-xs font-black uppercase tracking-wider"
                      style={{ color: '#c9a84c' }}
                    >
                      {notice.date.split(' ')[0]}
                    </div>
                    <div className="text-xs text-gray-400">
                      {notice.date.split(' ')[1]}
                    </div>
                  </div>

                  {/* Divider */}
                  <div
                    className="w-px flex-shrink-0"
                    style={{ background: 'rgba(201,168,76,0.3)' }}
                  />

                  {/* Content */}
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <h3 className="font-bold text-navy">{notice.title}</h3>
                      <span
                        className="text-xs px-2 py-0.5 rounded-full font-semibold"
                        style={{
                          background: notice.tagColor,
                          color: notice.tagText,
                        }}
                      >
                        {notice.tag}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {notice.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}