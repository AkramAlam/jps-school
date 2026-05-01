import { useState } from 'react'
import PageWrapper from '../components/PageWrapper'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'

export default function Admission() {
  const [form, setForm] = useState({
    name: '', grade: '', parent: '', phone: '', email: '', query: '',
  })

  const handleSubmit = () => {
    alert('Thank you! We will contact you shortly.\nCall: +91 85952 53593')
    setForm({ name: '', grade: '', parent: '', phone: '', email: '', query: '' })
  }

  return (
    <PageWrapper>
      <PageHero
        title="Admission 2025-26"
        subtitle="Simple, transparent admission process open for Pre-Nursery to Class XII."
        breadcrumb="Admission"
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">

            {/* ── LEFT: Info ── */}
            <Reveal dir="left">
              <div>
                <div className="text-gold text-xs font-bold tracking-widest uppercase mb-2">
                  Session 2025-26
                </div>
                <h2
                  className="font-playfair font-black text-navy mb-4"
                  style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', lineHeight: 1.2 }}
                >
                  Simple and{' '}
                  <span style={{ color: '#c9a84c' }}>Transparent Process</span>
                </h2>
                <div
                  className="w-14 h-1 rounded-full mb-6"
                  style={{ background: '#c9a84c' }}
                />
                <p className="text-gray-600 leading-loose mb-8">
                  Welcome to Jaypee Public School! We are committed to nurturing
                  young learners with the ability for self-exploration and growth.
                  After submitting the application form, parents are given a guided
                  school tour followed by an interactive session with the Principal.
                </p>

                {/* Age Criteria */}
                <div
                  className="rounded-2xl p-6 mb-6"
                  style={{ background: '#fdfaf5' }}
                >
                  <h4 className="font-playfair font-bold text-lg mb-4 text-navy">
                    Age Criteria (as on 31.03.2025)
                  </h4>
                  {[
                    ['Pre-Nursery', 'Minimum Age 2.5+'],
                    ['Nursery', 'Minimum Age 3.5+'],
                    ['KG', 'Minimum Age 4.5+'],
                    ['Class I', 'Minimum Age 5.5+'],
                  ].map(([cls, age]) => (
                    <div
                      key={cls}
                      className="flex justify-between py-2.5"
                      style={{ borderBottom: '1px dashed rgba(201,168,76,0.3)' }}
                    >
                      <span className="font-semibold text-sm text-navy">{cls}</span>
                      <span
                        className="text-sm font-bold"
                        style={{ color: '#c9a84c' }}
                      >
                        {age}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Admission Process */}
                <div
                  className="rounded-2xl p-6 mb-6"
                  style={{ background: '#0a1628' }}
                >
                  <h4
                    className="font-playfair font-bold text-lg mb-5"
                    style={{ color: '#c9a84c' }}
                  >
                    Admission Process
                  </h4>
                  {[
                    ['Step 1', 'Collect Application Form from school front desk'],
                    ['Step 2', 'Submit filled form with required documents within 3 days'],
                    ['Step 3', 'Guided school tour and interaction with the Principal'],
                    ['Step 4', 'Complete admission formalities and pay fee within 3 working days'],
                  ].map(([step, desc]) => (
                    <div
                      key={step}
                      className="flex gap-4 py-3"
                      style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}
                    >
                      <span
                        className="text-xs font-bold px-2 py-1 rounded flex-shrink-0 h-fit"
                        style={{ background: '#c9a84c', color: '#0a1628' }}
                      >
                        {step}
                      </span>
                      <span
                        className="text-sm"
                        style={{ color: 'rgba(255,255,255,0.8)' }}
                      >
                        {desc}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Admission Policy */}
                <div
                  className="rounded-2xl p-6 mb-6"
                  style={{ background: '#fdfaf5' }}
                >
                  <h4 className="font-playfair font-bold text-lg mb-4 text-navy">
                    Admission Policy
                  </h4>
                  {[
                    'Admission is granted on first come, first serve basis till availability of seats',
                    'Classes I onwards, complete academic transcripts of previous two classes must accompany the form',
                    'Parents will be invited for an interaction with the Principal to share the vision and mission of the school',
                    'Pre-Nursery to Class XII admissions are open for Session 2025-26',
                  ].map((point) => (
                    <div
                      key={point}
                      className="flex gap-3 py-2 text-sm text-gray-700"
                      style={{ borderBottom: '1px dashed rgba(201,168,76,0.3)' }}
                    >
                      <span style={{ color: '#c9a84c', flexShrink: 0 }}>✓</span>
                      {point}
                    </div>
                  ))}
                </div>

                {/* Documents */}
                <div
                  className="rounded-2xl p-6"
                  style={{ background: '#fdfaf5' }}
                >
                  <h4 className="font-playfair font-bold text-lg mb-4 text-navy">
                    Documents Required
                  </h4>
                  {[
                    'Self-Attested copy of Birth Certificate',
                    'Parent Visiting Card',
                    'Passport size photo of Child and Parent',
                    'Academic transcripts (Class II and above)',
                    'Latest Residence Proof',
                    'Blood Group Report',
                    'Vaccination Record and Chart',
                    'Transfer Certificate (Class II and above)',
                    'Caste Certificate if OBC or SC or ST',
                    'Medical Form and I-Card Form',
                  ].map((doc) => (
                    <div
                      key={doc}
                      className="flex gap-2 py-1.5 text-sm text-gray-700"
                    >
                      <span style={{ color: '#c9a84c' }}>✓</span>
                      {doc}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* ── RIGHT: Form ── */}
            <Reveal dir="right">
              <div
                className="rounded-2xl p-8 sticky top-28"
                style={{
                  background: '#fdfaf5',
                  boxShadow: '0 8px 40px rgba(0,0,0,0.08)',
                }}
              >
                <h3 className="font-playfair font-bold text-2xl mb-1 text-navy">
                  Enquiry Form
                </h3>
                <p className="text-sm text-gray-500 mb-6">
                  Fill in your details and we will get back to you shortly.
                </p>

                <div className="space-y-4">
                  {[
                    ['text', "Student Name", 'name', 'Full name of child'],
                    ['text', 'Parent or Guardian Name', 'parent', 'Your full name'],
                    ['tel', 'Contact Number', 'phone', '+91 XXXXX XXXXX'],
                    ['email', 'Email Address', 'email', 'your@email.com'],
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
                        className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all duration-200 bg-white"
                        style={{ border: '1.5px solid #e5e7eb' }}
                        onFocus={(e) => (e.target.style.borderColor = '#c9a84c')}
                        onBlur={(e) => (e.target.style.borderColor = '#e5e7eb')}
                      />
                    </div>
                  ))}

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                      Grade Applying For
                    </label>
                    <select
                      value={form.grade}
                      onChange={(e) =>
                        setForm({ ...form, grade: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg text-sm outline-none bg-white transition-all duration-200"
                      style={{ border: '1.5px solid #e5e7eb' }}
                      onFocus={(e) => (e.target.style.borderColor = '#c9a84c')}
                      onBlur={(e) => (e.target.style.borderColor = '#e5e7eb')}
                    >
                      <option value="">Select Grade</option>
                      {[
                        'Pre-Nursery', 'Nursery', 'KG',
                        'Class I', 'Class II', 'Class III',
                        'Class IV', 'Class V', 'Class VI',
                        'Class VII', 'Class VIII', 'Class IX',
                        'Class X', 'Class XI', 'Class XII',
                      ].map((g) => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                      Additional Queries
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Any questions you may have..."
                      value={form.query}
                      onChange={(e) =>
                        setForm({ ...form, query: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg text-sm outline-none bg-white resize-none transition-all duration-200"
                      style={{ border: '1.5px solid #e5e7eb' }}
                      onFocus={(e) => (e.target.style.borderColor = '#c9a84c')}
                      onBlur={(e) => (e.target.style.borderColor = '#e5e7eb')}
                    />
                  </div>

                  <button
                    onClick={handleSubmit}
                    className="w-full py-3.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                    style={{ background: '#c9a84c', color: '#0a1628' }}
                  >
                    Submit Enquiry
                  </button>

                  <div className="text-center pt-2">
                    <p className="text-xs text-gray-400 mb-1">Or call us directly</p>
                    
                    <a
                      href="tel:+918595253593"
                      className="font-bold text-sm"
                      style={{ color: '#c9a84c' }}
                    >
                      +91 85952 53593
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

          </div>
        </div>
      </section>
    </PageWrapper>
  )
}