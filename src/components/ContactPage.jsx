import { useState } from 'react';

const SUBJECTS = [
  'Article Tip / Story Idea',
  'Correction Request',
  'Partnership / Collaboration',
  'Advertising Enquiry',
  'General Feedback',
  'Other',
];

const inputClass = 'border border-gray-200 rounded-md px-3 py-2.5 text-sm outline-none focus:border-blue-700 transition-colors w-full bg-white font-[inherit]';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  return (
    <div className="flex-1 pb-12">
      <div className="bg-gradient-to-br from-blue-700 to-blue-900 text-white text-center py-16 px-4">
        <h1 className="text-[clamp(26px,5vw,42px)] font-extrabold mb-3">Contact Us</h1>
        <p className="text-lg opacity-90">We'd love to hear from you — tips, feedback, or collaboration</p>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_280px] gap-8">
          {/* Form */}
          <div>
            <h2 className="text-xl font-bold text-blue-700 mb-5">Send a Message</h2>
            {sent ? (
              <div className="bg-green-50 border border-green-400 rounded-lg p-5 flex gap-4 items-start">
                <span className="text-2xl">✅</span>
                <div>
                  <strong className="block text-base text-green-800 mb-1">Message received!</strong>
                  <p className="text-sm text-green-700 m-0">Thank you for reaching out. We'll get back to you within 2 business days.</p>
                </div>
              </div>
            ) : (
              <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-[13.5px] font-semibold text-gray-800">Full Name *</label>
                    <input id="name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder="Your full name" className={inputClass} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-[13.5px] font-semibold text-gray-800">Email Address *</label>
                    <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="your@email.com" className={inputClass} />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="subject" className="text-[13.5px] font-semibold text-gray-800">Subject *</label>
                  <select id="subject" name="subject" required value={form.subject} onChange={handleChange} className={inputClass}>
                    <option value="">Select a subject</option>
                    {SUBJECTS.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-[13.5px] font-semibold text-gray-800">Message *</label>
                  <textarea id="message" name="message" required rows={6} value={form.message} onChange={handleChange} placeholder="Write your message here..." className={`${inputClass} resize-y`} />
                </div>
                <button
                  type="submit"
                  className="self-start bg-blue-700 hover:bg-blue-900 text-white px-7 py-3 rounded-md text-[15px] font-semibold transition-colors cursor-pointer border-none"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col gap-4">
            {[
              {
                title: 'Editorial Team',
                items: ['📧 editorial@educationtoday365.com', '📱 Mon–Fri, 9AM–6PM IST'],
              },
              {
                title: 'Submit a Story',
                desc: 'Have an education story that deserves coverage? Send us your tip with a brief description, relevant links, and your contact details.',
              },
              {
                title: 'Advertising',
                items: ['📧 ads@educationtoday365.com', 'Reach 50,000+ education professionals, students, and parents daily.'],
              },
            ].map((card) => (
              <div key={card.title} className="bg-white rounded-lg p-5 shadow-sm">
                <h3 className="text-[15px] font-bold text-blue-700 mb-3">{card.title}</h3>
                {card.desc && <p className="text-sm text-gray-500 leading-relaxed">{card.desc}</p>}
                {card.items?.map(item => (
                  <p key={item} className="text-sm text-gray-500 mb-1.5">{item}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
