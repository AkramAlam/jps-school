import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageWrapper from '../components/PageWrapper'
import Reveal from '../components/Reveal'
import Marquee from '../components/Marquee'

const testimonials = [
  { name: 'Nafees Ahemad', role: 'Parent', initials: 'NA', bg: '#0a1628', text: 'Best school in this region. Teachers introduce new activities every week, keeping students engaged and focused on their studies.' },
  { name: 'Raj Kishor', role: 'Parent', initials: 'RK', bg: '#c9a84c', text: 'A fantastic experience! My daughter got admitted today and we are extremely happy with the school environment and dedicated staff.' },
  { name: 'Deepak Panchal', role: 'Parent', initials: 'DP', bg: '#1a4a3a', text: 'My niece has been studying here for 9 years. Affordable fees with the best quality education — a truly remarkable institution.' },
  { name: 'Yash Deep', role: 'Alumni', initials: 'YD', bg: '#1a2f52', text: 'Excellent school with very experienced teachers and a studious environment. Studied up to 10th standard and loved every moment.' },
  { name: 'Gourav Bhatia', role: 'Parent', initials: 'GB', bg: '#4a1a00', text: 'Well-equipped school with highly educated teachers and advanced facilities. One of the best in this entire area.' },
  { name: 'Yoshima', role: 'Alumni', initials: 'YS', bg: '#1a3a1a', text: "I proudly say I had an amazing experience. All teachers have great creativity to solve students' problems. Truly child-centred." },
]

const wings = [
  { tag: 'Nursery – KG', title: 'Pre-Primary Wing', emoji: '🌱', bg: 'linear-gradient(135deg,#1a4a3a,#0d2a22)', path: '/academics/pre-primary', desc: 'Nurturing children step-by-step with sensitivity towards their absorbent mind and stages of development.' },
  { tag: 'Class I – V', title: 'Primary Wing', emoji: '📖', bg: 'linear-gradient(135deg,#1a2f52,#0a1628)', path: '/academics/primary', desc: 'Building the foundation for a lifelong love of learning through engaging and interactive methods.' },
  { tag: 'Class VI – VIII', title: 'Middle Wing', emoji: '🔬', bg: 'linear-gradient(135deg,#4a1a2a,#2a0a14)', path: '/academics/middle', desc: 'Special inputs in Languages, Mathematics, Science and Technology for holistic academic growth.' },
  { tag: 'Class IX – XII', title: 'Senior Wing', emoji: '🎓', bg: 'linear-gradient(135deg,#3a2a0a,#1a1200)', path: '/academics/senior', desc: "Striving for excellence to enable students to stand tall in today's competitive world." },
]

export default function Home() {
  return (
    <PageWrapper>
      {/* ── HERO ── */}
      <section
        className="relative flex items-center"
        style={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg,#0a1628 0%,#1a2f52 45%,#0a1628 100%)',
          paddingTop: 80,
        }}
      >
        {/* Decorative rings */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[400, 300, 200].map((size, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                width: size, height: size,
                border: `1px solid rgba(201,168,76,${0.1 - i * 0.03})`,
                top: '10%', right: `${5 + i * 3}%`,
              }}
            />
          ))}
          <div
            className="absolute rounded-full"
            style={{ width: 250, height: 250, border: '1px solid rgba(201,168,76,0.07)', bottom: '15%', left: '5%' }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 py-28 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left content */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5 text-xs font-bold tracking-widest uppercase"
                style={{ background: 'rgba(201,168,76,0.12)', border: '1px solid rgba(201,168,76,0.35)', color: '#c9a84c' }}
              >
                ✦ CBSE Affiliated School · Faridabad, Haryana
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="font-playfair font-black text-white mb-6"
                style={{ fontSize: 'clamp(2.4rem,5vw,4.2rem)', lineHeight: 1.1 }}
              >
                Shaping Tomorrow's{' '}
                <span style={{ color: '#c9a84c' }}>Leaders Today</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="text-lg mb-8 max-w-lg"
                style={{ color: 'rgba(255,255,255,0.72)', lineHeight: 1.8 }}
              >
                Jaypee Public School nurtures young minds through value-based
                education, holistic development, and a vibrant learning environment.
                Excellence in every endeavour.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.45 }}
                className="flex flex-wrap gap-4 mb-12"
              >
                <Link
                  to="/admission"
                  className="px-7 py-3 rounded text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  style={{ background: '#c9a84c', color: '#0a1628' }}
                >
                  Apply for Admission
                </Link>
                <Link
                  to="/about"
                  className="px-7 py-3 rounded text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:-translate-y-1 hover:bg-gold hover:text-navy"
                  style={{ border: '2px solid #c9a84c', color: '#c9a84c' }}
                >
                  Explore School
                </Link>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-wrap gap-8 pt-8"
                style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}
              >
                {[['30+', 'Qualified Teachers'], ['800+', 'Students'], ['27+', 'Classrooms'], ['15+', 'Years']].map(([num, label]) => (
                  <div key={label}>
                    <div className="font-playfair font-black mb-1" style={{ fontSize: '2rem', color: '#c9a84c', lineHeight: 1 }}>{num}</div>
                    <div className="text-xs uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.55)' }}>{label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: Cards */}
            <motion.div
              initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="grid grid-cols-2 gap-4"
            >
              <div
                className="col-span-2 rounded-2xl flex items-center justify-center gap-6 p-8"
                style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)', height: 180 }}
              >
                <div className="text-6xl">🏫</div>
                <div>
                  <div className="font-playfair font-black text-white text-2xl">Established</div>
                  <div className="font-playfair font-black text-5xl" style={{ color: '#c9a84c' }}>2010</div>
                  <div className="text-xs uppercase tracking-widest mt-1" style={{ color: 'rgba(255,255,255,0.6)' }}>Excellence Since Inception</div>
                </div>
              </div>
              <div
                className="rounded-2xl flex flex-col items-center justify-center gap-2 p-6"
                style={{ background: 'linear-gradient(135deg,#c9a84c,#a07a2a)', height: 150 }}
              >
                <div className="font-playfair font-black text-3xl" style={{ color: '#0a1628' }}>CBSE</div>
                <div className="text-xs font-bold uppercase tracking-widest" style={{ color: '#0a1628' }}>Affiliated</div>
              </div>
              <div
                className="rounded-2xl flex flex-col items-center justify-center gap-2 p-6"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', height: 150 }}
              >
                <div className="text-4xl">🏆</div>
                <div className="text-white font-semibold text-sm text-center">Award Winning School</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <Marquee />

      {/* ── ABOUT PREVIEW ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            <Reveal dir="left">
              <div className="relative">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl flex items-center justify-center text-8xl" style={{ background: 'linear-gradient(135deg,#e8f4f0,#c8e6dc)', height: 320 }}>🏫</div>
                  <div className="rounded-2xl flex items-center justify-center text-5xl" style={{ background: 'linear-gradient(135deg,#fef3d8,#f9e09a)', height: 152 }}>📚</div>
                  <div className="rounded-2xl flex items-center justify-center text-5xl" style={{ background: 'linear-gradient(135deg,#e8eef8,#c5d3ed)', height: 152 }}>🎓</div>
                </div>
                <div className="absolute -top-4 -right-4 rounded-xl p-5 text-center" style={{ background: '#0a1628', boxShadow: '0 8px 28px rgba(10,22,40,0.3)' }}>
                  <div className="font-playfair font-black" style={{ fontSize: '2.5rem', color: '#c9a84c', lineHeight: 1 }}>15+</div>
                  <div className="text-xs uppercase tracking-wider text-white/70 mt-1">Years of<br />Excellence</div>
                </div>
              </div>
            </Reveal>

            <Reveal dir="right">
              <div>
                <div className="text-gold text-xs font-bold tracking-widest uppercase mb-2">About Us</div>
                <h2 className="font-playfair font-black text-navy mb-4" style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', lineHeight: 1.2 }}>
                  Welcome to <span style={{ color: '#c9a84c' }}>Jaypee Public School</span>
                </h2>
                <div className="w-14 h-1 rounded-full mb-6" style={{ background: '#c9a84c' }} />
                <p className="text-gray-600 leading-loose mb-4">
                  Jaypee Public School is an English medium co-educational school following the norms of NCERT. Managed by JAM Udhar Sewa Samiti, it aims at the mental and physical development of each child.
                </p>
                <p className="text-gray-600 leading-loose mb-8">
                  We believe in providing a platform to give free expression to their thoughts, hopes, and aspirations. The school promotes critical thinking and value-based education.
                </p>
                <div className="grid grid-cols-2 gap-3 mb-8">
                  {['CBSE Curriculum', 'Expert Faculty', 'Modern Facilities', 'Co-curricular Activities'].map(feat => (
                    <div key={feat} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: '#fdfaf5' }}>
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0" style={{ background: '#c9a84c', color: '#0a1628' }}>✓</div>
                      <span className="text-sm font-semibold text-navy">{feat}</span>
                    </div>
                  ))}
                </div>
                <Link
                  to="/about"
                  className="inline-block px-7 py-3 rounded text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:-translate-y-1"
                  style={{ background: '#c9a84c', color: '#0a1628' }}
                >
                  Read More →
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── NOTICE + NEWS ── */}
      <section className="py-20" style={{ background: '#fdfaf5' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            <Reveal>
              <div className="bg-white rounded-2xl p-9" style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl" style={{ background: '#0a1628' }}>📋</div>
                  <div>
                    <div className="text-gold text-xs font-bold tracking-widest uppercase">Updates</div>
                    <h3 className="font-playfair font-bold text-xl text-navy">Notice Board</h3>
                  </div>
                </div>
                {[
                  ['Registration Open for Session 2025–2026', 'Online & Offline both modes available'],
                  ['Annual Results Announcement', 'Result will be announced on 30th March 2025'],
                  ['Karate & Taekwondo Classes — Free!', 'Completely free for all JPS students'],
                  ['Admission Enquiry Helpline', '+91 85952 53593 / +91 98917 48855'],
                ].map(([title, sub], i) => (
                  <div key={i} className="flex gap-3 py-3" style={{ borderBottom: '1px dashed rgba(201,168,76,0.3)' }}>
                    <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5" style={{ background: '#c9a84c' }} />
                    <div>
                      <p className="font-semibold text-sm text-navy">{title}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="bg-white rounded-2xl p-9" style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl" style={{ background: '#c9a84c' }}>📰</div>
                  <div>
                    <div className="text-gold text-xs font-bold tracking-widest uppercase">Happenings</div>
                    <h3 className="font-playfair font-bold text-xl text-navy">Latest News</h3>
                  </div>
                </div>
                {[
                  ['🌟', '#f0f4ff', 'Introducing Pre-Nursery Wing', 'New wing added for the youngest learners'],
                  ['🏆', '#fff8e8', 'Annual Sports Day 2025', 'Celebrating athleticism & team spirit'],
                  ['🎨', '#f0fff4', 'Art & Craft Exhibition', 'Students showcase their creative talents'],
                  ['📊', '#fff0f0', 'Board Exam Results 2024', 'Outstanding performance by our students'],
                ].map(([icon, bg, title, sub], i) => (
                  <div key={i} className="flex gap-3 py-3 cursor-pointer" style={{ borderBottom: '1px dashed rgba(201,168,76,0.3)' }}>
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: bg }}>{icon}</div>
                    <div>
                      <p className="font-semibold text-sm text-navy">{title}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── WINGS ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="text-center mb-14">
              <div className="text-gold text-xs font-bold tracking-widest uppercase mb-2">Our Programs</div>
              <h2 className="font-playfair font-black text-navy mb-4" style={{ fontSize: 'clamp(1.8rem,3vw,2.8rem)' }}>Academic Wings</h2>
              <div className="w-14 h-1 bg-gold rounded-full mx-auto mb-4" />
              <p className="text-gray-500 max-w-lg mx-auto leading-relaxed">From nursery to senior secondary, comprehensive education for every stage of growth.</p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {wings.map((wing, i) => (
              <Reveal key={wing.title} delay={i * 0.1}>
                <Link to={wing.path} className="block group">
                  <div className="rounded-2xl overflow-hidden relative cursor-pointer" style={{ background: '#0a1628' }}>
                    <div
                      className="flex items-center justify-center text-8xl transition-all duration-500 group-hover:scale-110 group-hover:opacity-50"
                      style={{ background: wing.bg, height: 280 }}
                    >
                      {wing.emoji}
                    </div>
                    <div className="absolute inset-0 p-7 flex flex-col justify-end" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 60%)' }}>
                      <span className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-2 w-fit" style={{ background: '#c9a84c', color: '#0a1628' }}>{wing.tag}</span>
                      <h3 className="font-playfair text-white font-bold text-xl mb-1">{wing.title}</h3>
                      <p className="text-sm max-h-0 overflow-hidden opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100" style={{ color: 'rgba(255,255,255,0.8)' }}>{wing.desc}</p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg,#0a1628,#1a2f52)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[['30+', 'Qualified Teachers'], ['800+', 'Happy Students'], ['27+', 'Classrooms'], ['15+', 'Years of Excellence']].map(([num, label], i) => (
              <Reveal key={label} delay={i * 0.1}>
                <div>
                  <div className="font-playfair font-black mb-2" style={{ fontSize: 'clamp(2rem,4vw,3rem)', color: '#c9a84c' }}>{num}</div>
                  <div className="w-8 h-0.5 mx-auto mb-3" style={{ background: '#c9a84c' }} />
                  <div className="text-xs uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.65)' }}>{label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24" style={{ background: '#fdfaf5' }}>
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="text-center mb-14">
              <div className="text-gold text-xs font-bold tracking-widest uppercase mb-2">Voices of Trust</div>
              <h2 className="font-playfair font-black text-navy mb-4" style={{ fontSize: 'clamp(1.8rem,3vw,2.8rem)' }}>What Parents Say</h2>
              <div className="w-14 h-1 bg-gold rounded-full mx-auto" />
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={(i % 3) * 0.1}>
                <div className="bg-white rounded-2xl p-7 relative transition-all duration-300 hover:-translate-y-2 hover:shadow-xl" style={{ borderTop: '3px solid #c9a84c', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
                  <div className="absolute top-2 left-4 font-playfair text-6xl leading-none" style={{ color: '#c9a84c', opacity: 0.15 }}>"</div>
                  <div className="text-gold text-sm mb-3">★★★★★</div>
                  <p className="text-gray-600 leading-relaxed text-sm mb-5">{t.text}</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0" style={{ background: t.bg, color: '#c9a84c' }}>{t.initials}</div>
                    <div>
                      <div className="font-bold text-sm text-navy">{t.name}</div>
                      <div className="text-xs text-gray-500">{t.role}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── ADMISSION CTA ── */}
      <section className="py-20 text-center relative overflow-hidden" style={{ background: 'linear-gradient(135deg,#0a1628,#1a2f52)' }}>
        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <Reveal>
            <div className="inline-block px-5 py-2 rounded-full text-xs font-bold tracking-widest uppercase mb-6" style={{ background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.35)', color: '#c9a84c' }}>
              🎓 Admission Open 2025–26
            </div>
            <h2 className="font-playfair font-black text-white mb-4" style={{ fontSize: 'clamp(1.8rem,3vw,2.8rem)' }}>
              Give Your Child the Best{' '}
              <span style={{ color: '#c9a84c' }}>Start in Life</span>
            </h2>
            <p className="mb-8 text-lg" style={{ color: 'rgba(255,255,255,0.72)', lineHeight: 1.8 }}>
              Enrol your child at Jaypee Public School and watch them thrive academically, socially, and personally.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/admission" className="px-7 py-3 rounded text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:-translate-y-1" style={{ background: '#c9a84c', color: '#0a1628' }}>
                📝 Apply Now
              </Link>
              <a href="tel:+918595253593" className="px-7 py-3 rounded text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:-translate-y-1 hover:bg-gold hover:text-navy" style={{ border: '2px solid #c9a84c', color: '#c9a84c' }}>
                📞 Call Us
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </PageWrapper>
  )
}