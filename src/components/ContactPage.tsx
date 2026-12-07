import React, { useState } from 'react';
import { CheckCircle2, Mail, Phone } from 'lucide-react';
import { SubPageHeader } from './ProductsPage';
import { validateContactForm, type ContactFormInput } from '../utils/sliderMath';
import { soundEngine } from '../utils/soundEngine';
import type { AppRoute } from './PullMeNav';

interface ContactPageProps {
  onNavigate: (route: AppRoute) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [form, setForm] = useState<ContactFormInput>({
    name: '',
    email: '',
    subject: 'Wholesale & Retail Enquiry',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateContactForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      soundEngine.playThud(0.6);
      return;
    }
    setErrors({});
    setSubmitted(true);
    soundEngine.playPop(640);
  };

  return (
    <div className="min-h-screen bg-[#B6FE00] crumpled-paper pb-24">
      <SubPageHeader onNavigate={onNavigate} />

      <div className="relative z-10 max-w-[1220px] mx-auto px-5 sm:px-10 pt-8 sm:pt-12">
        <div className="text-center">
          <h1
            className="font-display font-black uppercase text-[#003900] leading-[0.86] tracking-[-0.025em]"
            style={{ fontSize: 'clamp(3.8rem, 11vw, 9.2rem)' }}
          >
            LET’S STICK
            <br />
            TOGETHER
          </h1>

          {/* Direct SB Tape Group Contact Channels */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-8">
            <a
              href="mailto:sales@sbgroup.com.my"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#003900] text-[#B6FE00] font-display font-black uppercase text-xl sm:text-2xl tracking-wide hover:scale-105 transition-transform"
            >
              <Mail className="w-5 h-5" />
              SALES@SBGROUP.COM.MY
            </a>
            <a
              href="tel:+60389463600"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#F7F8F3] text-[#003900] font-display font-black uppercase text-xl sm:text-2xl tracking-wide shadow-sm hover:scale-105 transition-transform tabular-nums"
            >
              <Phone className="w-5 h-5" />
              +603 8946 3600
            </a>
          </div>
        </div>

        {/* Interactive Validated Contact Card */}
        <div className="mt-14 max-w-2xl mx-auto kraft-cardboard rounded-[40px] p-8 sm:p-12 shadow-[0_24px_48px_rgba(0,57,0,0.18)] relative">
          <div
            aria-hidden="true"
            className="masking-tape-strip absolute -top-5 left-1/2 -translate-x-1/2 w-40 h-10 -rotate-2"
          />

          {submitted ? (
            <div className="py-8 text-center text-[#003900]">
              <CheckCircle2 className="w-14 h-14 mx-auto text-[#003900]" />
              <h2 className="mt-4 font-display font-black uppercase text-4xl sm:text-5xl leading-none">
                MESSAGE STUCK!
              </h2>
              <p className="mt-3 text-base sm:text-lg font-medium text-[#5C3604]">
                Thanks, {form.name.trim()}. Our team at SB Tape Group will reply to{' '}
                <span className="font-bold">{form.email.trim()}</span> shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({
                    name: '',
                    email: '',
                    subject: 'Wholesale & Retail Enquiry',
                    message: '',
                  });
                }}
                className="mt-6 px-6 py-3 rounded-full bg-[#003900] text-[#B6FE00] font-display font-black uppercase text-lg tracking-wide cursor-pointer"
              >
                SEND ANOTHER NOTE
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <h2 className="font-display font-black uppercase text-3xl sm:text-4xl text-[#5C3604] leading-none">
                DROP US A NOTE
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-display font-extrabold uppercase text-sm tracking-wider text-[#5C3604] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Mei Ling"
                    className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F2] text-[#003900] border-2 border-[#003900]/15 focus:border-[#003900] focus:outline-none font-medium"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1 text-xs font-bold text-[#9E1C0B]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-display font-extrabold uppercase text-sm tracking-wider text-[#5C3604] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F2] text-[#003900] border-2 border-[#003900]/15 focus:border-[#003900] focus:outline-none font-medium"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 text-xs font-bold text-[#9E1C0B]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-display font-extrabold uppercase text-sm tracking-wider text-[#5C3604] mb-1.5"
                >
                  Topic
                </label>
                <select
                  id="contact-subject"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F2] text-[#003900] border-2 border-[#003900]/15 focus:border-[#003900] focus:outline-none font-medium"
                >
                  <option>Wholesale &amp; Retail Enquiry</option>
                  <option>Product Question</option>
                  <option>Collaboration &amp; Events</option>
                  <option>General Hello</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-display font-extrabold uppercase text-sm tracking-wider text-[#5C3604] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us what you are making, stocking, or fixing..."
                  className="w-full px-4 py-3 rounded-2xl bg-[#FAF8F2] text-[#003900] border-2 border-[#003900]/15 focus:border-[#003900] focus:outline-none font-medium resize-y"
                />
                {errors.message && (
                  <p role="alert" className="mt-1 text-xs font-bold text-[#9E1C0B]">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-full bg-[#003900] text-[#B6FE00] font-display font-black uppercase text-2xl tracking-wide shadow-lg hover:bg-[#004D00] active:scale-[0.99] transition-all cursor-pointer"
              >
                SEND MESSAGE
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
