import { useState, type FormEvent } from 'react';
import { Mail, MapPin, Phone, Send, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { PageHero } from '../components/layout/PageHero';
import { Reveal } from '../components/ui/MotionPrimitives';
import { siteConfig } from '../data/siteConfig';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const activeContacts = siteConfig.contacts[siteConfig.contacts.activeProfile];

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      next.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (!siteConfig.contactFormEndpoint) {
      setStatus('error');
      setStatusMessage(
        `No submission endpoint is configured yet. Please email us directly at ${siteConfig.email} until a form service is connected.`
      );
      return;
    }

    setStatus('loading');
    setStatusMessage('');

    try {
      const response = await fetch(siteConfig.contactFormEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setStatus('success');
      setStatusMessage('Your message has been sent. We will get back to you shortly.');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus('error');
      setStatusMessage(
        err instanceof Error
          ? `${err.message}. You can also email us at ${siteConfig.email}.`
          : `Unable to send message. Please email us at ${siteConfig.email}.`
      );
    }
  };

  return (
    <>
      <PageHero
        title="Contact Us"
        breadcrumb="Contact"
        subtitle="Reach out to AeroClub Nitte for workshops, sponsorships, collaborations, or membership inquiries."
        bannerOriginalPath="assets/img/banners/Contact-us.png"
      />

      <section className="relative py-16 sm:py-24">
        <div className="pointer-events-none absolute inset-0 section-blue-aura opacity-50" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            <Reveal className="aivera-card rounded-2xl p-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-600/15 text-blue-400">
                <MapPin className="h-4 w-4" />
              </div>
              <h2 className="font-display mt-4 text-base font-bold text-white">Address</h2>
              <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                {siteConfig.address}
              </p>
            </Reveal>

            <Reveal delay={0.08} className="aivera-card rounded-2xl p-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-600/15 text-blue-400">
                <Phone className="h-4 w-4" />
              </div>
              <h2 className="font-display mt-4 text-base font-bold text-white">Call Us</h2>
              <div className="mt-2 space-y-1.5 text-xs text-zinc-400 sm:text-sm">
                {activeContacts.map((person) => (
                  <p key={person.phone}>
                    <span>{person.role}:</span>{' '}
                    <a
                      href={`tel:${person.phone.replace(/\s+/g, '')}`}
                      className="font-mono text-zinc-200 hover:text-blue-400"
                    >
                      {person.phone}
                    </a>{' '}
                    <span className="text-xs text-zinc-500">({person.name})</span>
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.16} className="aivera-card rounded-2xl p-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-600/15 text-blue-400">
                <Mail className="h-4 w-4" />
              </div>
              <h2 className="font-display mt-4 text-base font-bold text-white">Email Us</h2>
              <p className="mt-2 text-xs text-zinc-300 sm:text-sm">
                <a href={`mailto:${siteConfig.email}`} className="transition hover:text-blue-400">
                  {siteConfig.email}
                </a>
              </p>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <Reveal className="aivera-card overflow-hidden rounded-2xl p-2 lg:col-span-5">
              <iframe
                title="AeroClub Nitte Location Map"
                src={siteConfig.googleMapsEmbedUrl}
                className="h-[360px] w-full rounded-xl border-0 lg:h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Reveal>

            <Reveal delay={0.08} className="aivera-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
              <h2 className="font-display text-xl font-bold tracking-tight text-white">
                Send a Message
              </h2>
              <p className="mt-1.5 text-xs text-zinc-400 sm:text-sm">
                Have a question about workshops, sponsorships, or membership? Send us a note.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-300">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="mt-1.5 w-full rounded-lg border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-blue-500/60 focus:outline-none"
                    />
                    {errors.name && <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300">
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-lg border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-blue-500/60 focus:outline-none"
                    />
                    {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-medium text-zinc-300">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Workshop inquiry / Sponsorship"
                    className="mt-1.5 w-full rounded-lg border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-blue-500/60 focus:outline-none"
                  />
                  {errors.subject && <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Write your message here..."
                    className="mt-1.5 w-full rounded-lg border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-blue-500/60 focus:outline-none"
                  />
                  {errors.message && <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>}
                </div>

                {status === 'success' && (
                  <div className="flex items-start gap-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs text-emerald-200">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{statusMessage}</span>
                  </div>
                )}

                {status === 'error' && (
                  <div className="flex items-start gap-2.5 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-200">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <span>{statusMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-5 py-2.5 text-xs font-semibold tracking-wide text-white shadow-[0_0_24px_-4px_rgba(37,99,235,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500 disabled:opacity-60"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
