import { useState } from 'react'
import PageWrapper from '../components/PageWrapper'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

export default function Contact() {
  const [form, setForm] = useState({
    name: '', phone: '', email: '', subject: '', message: '',
  })

  return (
    <PageWrapper>
      <PageHero
        title="Get In Touch"
        subtitle="We'd love to hear from you. Reach out for admissions, queries, or feedback."
        breadcrumb="Contact Us"
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-12">

            {/* ── Contact Info ── */}
            <div className="space-y-4">
              {[
                { icon: '📍', title: 'Address', lines: ['Surya Vihar, Surya Vihar Part III,', 'Sehatpur, Faridabad,', 'Haryana – 121013'] },
                { icon: '📞', title: 'Phone', lines: ['+91 85952 53593', '+91 98917 48855'] },
                { icon: '✉️', title: 'Email', lines: ['info@jpsfaridabad.com', 'jaypeepublicschool.faridabad@gmail.com'] },
                { icon: '🌐', title: 'Website', lines: ['www.jpsfaridabad.com'] },
              ].map((card, i) => (
                <Reveal key={card.title} delay={i * 0.08}>
                  <div
                    className="flex gap-4 p-5 rounded-xl"
                    style={{ background: '#0a1628' }}
                  >
                    <div
                      className="w-11 h-11 rounded-lg flex items-center justify-center text-xl flex-shrink-0"
                      style={{ background: 'rgba(201,168,76,0.15)' }}
                    >
                      {card.icon}
                    </div>
                    <div>
                      <div
                        className="text-xs font-bold uppercase tracking-wider mb-1"
                        style={{ color: '#c9a84c' }}
                      >
                        {card.title}
                      </div>
                      {card.lines.map((line) => (
                        <div
                          key={line}
                          className="text-sm"
                          style={{ color: 'rgba(255,255,255,0.75)' }}
                        >
                          {line}
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* ── Contact Form ── */}
            <Reveal dir="right">
              <div
                className="lg:col-span-2 rounded-2xl p-8"
                style={{ background: '#fdfaf5', boxShadow: '0 4px 32px rgba(0,0,0,0.07)' }}
              >
                <h3 className="font-playfair font-bold text-2xl mb-6 text-navy">
                  Send Us a Message
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    ['text', 'Your Name', 'name', 'Full name'],
                    ['tel', 'Phone Number', 'phone', '+91 XXXXX XXXXX'],
                    ['email', 'Email Address', 'email', 'your@email.com'],
                    ['text', 'Subject', 'subject', 'What is this about?'],
                  ].map(([type, label, field, placeholder]) => (
                    <div key={field}>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                        {label}
                      </label>
                      <input
                        type={type}
                        placeholder={placeholder}
                        value={form[field]}
                        onChange={(e) =>
                          setForm({ ...form, [field]: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-lg text-sm outline-none bg-white transition-all duration-200"
                        style={{ border: '1.5px solid #e5e7eb' }}
                        onFocus={(e) => (e.target.style.borderColor = '#c9a84c')}
                        onBlur={(e) => (e.target.style.borderColor = '#e5e7eb')}
                      />
                    </div>
                  ))}

                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                      Your Message
                    </label>
                    <textarea
                      rows={5}
                      placeholder="Write your message here..."
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg text-sm outline-none bg-white resize-none transition-all duration-200"
                      style={{ border: '1.5px solid #e5e7eb' }}
                      onFocus={(e) => (e.target.style.borderColor = '#c9a84c')}
                      onBlur={(e) => (e.target.style.borderColor = '#e5e7eb')}
                    />
                  </div>

                  <div className="md:col-span-2">
                    <button
                      onClick={() =>
                        alert('Message sent! We will contact you soon.')
                      }
                      className="w-full py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                      style={{ background: '#c9a84c', color: '#0a1628' }}
                    >
                      Send Message →
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Map */}
          <Reveal>
            <div
              className="rounded-2xl overflow-hidden"
              style={{ height: 380, boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3510.3!2d77.3050!3d28.3900!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDIzJzI0LjAiTiA3N8KwMTgnMTguMCJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
                width="100%"
                height="380"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="JPS Location"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </PageWrapper>
  )
}