'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Send, CheckCircle, Clock, Shield, Users, AlertCircle, ArrowUpRight } from 'lucide-react';
import { companyInfo } from '@/lib/constants';

const whyChooseUs = [
  { icon: Clock, title: '24–48h response', description: 'Quick replies to serious inquiries.' },
  { icon: Shield, title: 'NDA on request', description: 'Your roadmap stays confidential.' },
  { icon: Users, title: 'Direct access', description: 'Talk to engineers, not account layers.' },
] as const;

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    budget: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message');
      }

      if (data.mailtoLink) {
        window.location.href = data.mailtoLink;
        setTimeout(() => {
          setIsSubmitting(false);
          setIsSubmitted(true);
          setTimeout(() => {
            setFormData({
              name: '',
              email: '',
              company: '',
              service: '',
              budget: '',
              message: '',
            });
            setIsSubmitted(false);
          }, 5000);
        }, 1000);
      } else {
        setIsSubmitting(false);
        setIsSubmitted(true);
        setTimeout(() => {
          setFormData({
            name: '',
            email: '',
            company: '',
            service: '',
            budget: '',
            message: '',
          });
          setIsSubmitted(false);
        }, 5000);
      }
    } catch {
      setIsSubmitting(false);
      const subject = encodeURIComponent(`New Project Inquiry from ${formData.name}`);
      const body = encodeURIComponent(
        `
Client Information:
Name: ${formData.name}
Email: ${formData.email}
${formData.company ? `Company: ${formData.company}\n` : ''}
Service Required: ${formData.service}
${formData.budget ? `Budget: ${formData.budget}\n` : ''}

Project Details:
${formData.message}
      `.trim()
      );

      const mailtoLink = `mailto:${companyInfo.email}?subject=${subject}&body=${body}`;
      setError('Unable to send automatically. Opening your email client...');

      setTimeout(() => {
        window.location.href = mailtoLink;
        setError('');
        setIsSubmitted(true);
        setTimeout(() => {
          setFormData({
            name: '',
            email: '',
            company: '',
            service: '',
            budget: '',
            message: '',
          });
          setIsSubmitted(false);
        }, 3000);
      }, 2000);
    }
  };

  const inputClass =
    'w-full rounded-xl border border-zinc-200 bg-white px-4 py-3.5 text-sm text-zinc-900 placeholder:text-zinc-400 transition focus:border-[#F46530] focus:outline-none focus:ring-2 focus:ring-[#F46530]/15';
  const whatsappUrl = `https://wa.me/${companyInfo.phone.replace(/\D/g, '')}?text=${encodeURIComponent('Hi HelixCore, I would like to discuss a project.')}`;

  return (
    <section id="contact" className="relative overflow-hidden border-t border-zinc-200 bg-gradient-to-b from-white to-zinc-50 py-20 md:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(244,101,48,0.05),transparent_60%)]" />

      <div className="container relative mx-auto px-4 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <header className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-500">Contact</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 md:text-4xl">Start your project</h2>
            <p className="mt-4 text-sm text-zinc-600 md:text-base">
              Tell us what you are building. We will reply within 24–48 hours with the recommended next step.
            </p>
          </header>

          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
            <aside className="flex flex-col gap-4 lg:col-span-4">
              <a
                href={`mailto:${companyInfo.email}`}
                className="group flex gap-4 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zinc-950 text-white transition group-hover:bg-[#F46530]">
                  <Mail className="h-5 w-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Email</p>
                  <p className="mt-1 truncate text-sm font-semibold text-zinc-950">{companyInfo.email}</p>
                </div>
                <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-zinc-300 transition group-hover:text-[#F46530]" aria-hidden />
              </a>

              <a
                href={`tel:${companyInfo.phone.replace(/\s/g, '')}`}
                className="group flex gap-4 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zinc-950 text-white transition group-hover:bg-[#F46530]">
                  <Phone className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Phone</p>
                  <p className="mt-1 text-sm font-semibold text-zinc-950">{companyInfo.phone}</p>
                </div>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white transition group-hover:bg-emerald-700">
                  <MessageCircle className="h-5 w-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">WhatsApp</p>
                  <p className="mt-1 text-sm font-semibold text-zinc-950">Message the studio</p>
                  <p className="mt-0.5 text-xs text-zinc-600">For a faster project conversation</p>
                </div>
                <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-emerald-500" aria-hidden />
              </a>

              <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-950 text-white">
                  <MapPin className="h-5 w-5" aria-hidden />
                </span>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-zinc-500">Studio</p>
                <p className="mt-1 text-sm font-medium text-zinc-800">{companyInfo.location}</p>
                <p className="mt-1 text-xs text-zinc-500">
                  {companyInfo.addressLine}, {companyInfo.addressLocality}
                </p>
              </div>

              <a
                href={companyInfo.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-950 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-zinc-950/10 transition hover:bg-[#F46530]"
              >
                Book a call
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </aside>

            <div className="lg:col-span-8">
              <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-[0_12px_40px_-20px_rgba(0,0,0,0.12)]">
                <div className="border-b border-zinc-100 bg-zinc-50/80 px-6 py-5 md:px-8">
                  <h3 className="text-lg font-bold text-zinc-950">Project inquiry</h3>
                  <p className="mt-1 text-sm text-zinc-600">Tell us what you&apos;re building.</p>
                </div>

                <div className="p-6 md:p-8">
                  {isSubmitted ? (
                    <div className="py-10 text-center">
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                        <CheckCircle className="h-8 w-8" aria-hidden />
                      </div>
                      <h3 className="mt-6 text-lg font-bold text-zinc-950">Thank you</h3>
                      <p className="mx-auto mt-2 max-w-md text-sm text-zinc-600">
                        If your email client opened, send the draft to complete your message. We will follow up
                        shortly.
                      </p>
                      <button
                        type="button"
                        onClick={() => setIsSubmitted(false)}
                        className="mt-8 text-sm font-semibold text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:decoration-[#F46530]"
                      >
                        Send another message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      {error ? (
                        <div className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden />
                          <p>{error}</p>
                        </div>
                      ) : null}

                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="contact-name" className="mb-2 block text-xs font-semibold uppercase tracking-wide text-zinc-600">
                            Full name <span className="text-[#F46530]">*</span>
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className={inputClass}
                            placeholder="Your name"
                          />
                        </div>
                        <div>
                          <label htmlFor="contact-email" className="mb-2 block text-xs font-semibold uppercase tracking-wide text-zinc-600">
                            Work email <span className="text-[#F46530]">*</span>
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className={inputClass}
                            placeholder="you@company.com"
                          />
                        </div>
                      </div>

                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="contact-company" className="mb-2 block text-xs font-semibold uppercase tracking-wide text-zinc-600">
                            Company <span className="font-normal normal-case tracking-normal text-zinc-400">(optional)</span>
                          </label>
                          <input
                            id="contact-company"
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            className={inputClass}
                            placeholder="Optional"
                          />
                        </div>
                        <div>
                          <label htmlFor="contact-budget" className="mb-2 block text-xs font-semibold uppercase tracking-wide text-zinc-600">
                            Budget range <span className="font-normal normal-case tracking-normal text-zinc-400">(optional)</span>
                          </label>
                          <select
                            id="contact-budget"
                            name="budget"
                            value={formData.budget}
                            onChange={handleChange}
                            className={inputClass}
                          >
                            <option value="">Select range</option>
                            <option value="<5k">Under $5,000</option>
                            <option value="5k-10k">$5,000 – $10,000</option>
                            <option value="10k-25k">$10,000 – $25,000</option>
                            <option value="25k-50k">$25,000 – $50,000</option>
                            <option value="50k+">$50,000+</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="contact-service" className="mb-2 block text-xs font-semibold uppercase tracking-wide text-zinc-600">
                          Service <span className="text-[#F46530]">*</span>
                        </label>
                        <select
                          id="contact-service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          required
                          className={inputClass}
                        >
                          <option value="">Select a service</option>
                          <optgroup label="Game Development">
                            <option value="Unity Game Development">Unity game development</option>
                            <option value="Mobile and PC Games">Mobile and PC games</option>
                            <option value="Game Porting Services">Game porting</option>
                            <option value="Live Operations">Live operations</option>
                          </optgroup>
                          <optgroup label="Game Growth Creatives">
                            <option value="Gameplay Trailers">Gameplay trailers</option>
                            <option value="Video Ads">Video ads</option>
                            <option value="Playable Ads">Playable ads</option>
                            <option value="Store Listing Creatives">Store listing creatives</option>
                            <option value="ASO Support">ASO support</option>
                          </optgroup>
                          <optgroup label="Product Development">
                            <option value="AI Products">AI products</option>
                            <option value="Web Applications">Web applications</option>
                            <option value="Automation">Automation</option>
                            <option value="E-commerce">E-commerce</option>
                          </optgroup>
                          <option value="Other Services">Other</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="contact-message" className="mb-2 block text-xs font-semibold uppercase tracking-wide text-zinc-600">
                          Project details <span className="text-[#F46530]">*</span>
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows={5}
                          className={`${inputClass} resize-none`}
                          placeholder="Goals, timeline, links, constraints…"
                        />
                      </div>

                      <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
                        <div className="flex gap-3">
                          <Shield className="mt-0.5 h-5 w-5 shrink-0 text-zinc-600" aria-hidden />
                          <p className="text-xs leading-relaxed text-zinc-600">
                            NDA available on request. We don&apos;t sell your information.
                          </p>
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F46530] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#F46530]/20 transition hover:bg-[#e85e2d] disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <>
                            <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                            Sending…
                          </>
                        ) : (
                          <>
                            Get a project plan
                            <Send className="h-4 w-4" aria-hidden />
                          </>
                        )}
                      </button>

                      <p className="text-center text-xs leading-relaxed text-zinc-500">
                        Tell us what you are building. We will reply within 24–48 hours with the recommended next step.
                      </p>

                      <p className="text-center text-[11px] text-zinc-500">
                        By submitting, you agree we may contact you about this inquiry. Unsubscribe anytime.
                      </p>
                    </form>
                  )}
                </div>
              </div>

              <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                {whyChooseUs.map(({ icon: Icon, title, description }) => (
                  <li
                    key={title}
                    className="flex gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-4 shadow-sm"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-950 text-white">
                      <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-zinc-950">{title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-zinc-600">{description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
