import { motion } from 'framer-motion';
import {
  AlertCircle,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { BRAND } from '../../data/brand';
import { buildWhatsAppEnquiryUrl, CONTACT_CONFIG } from '../../data/config';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { InstagramIcon, YoutubeIcon } from '../ui/SocialIcons';

interface ContactErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

/**
 * Contact Section ("LET'S TALK MUSIC") with validated enquiry form,
 * WhatsApp direct button, email link, and configurable social links.
 */
export function ContactSection() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [preparedNotice, setPreparedNotice] = useState(false);

  const validate = (): boolean => {
    const next: ContactErrors = {};
    if (!fullName.trim()) next.fullName = 'Full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!subject.trim()) next.subject = 'Please add a subject.';
    if (message.trim().length < 8) {
      next.message = 'Please enter a message (at least 8 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setPreparedNotice(true);
  };

  const handleSendViaWhatsApp = () => {
    const formatted = [
      `${BRAND.name} – CONTACT ENQUIRY`,
      `Name: ${fullName.trim()}`,
      `Email: ${email.trim()}`,
      `Phone: ${phone.trim()}`,
      `Subject: ${subject.trim()}`,
      `Message: ${message.trim()}`,
    ].join('\n');
    window.open(
      buildWhatsAppEnquiryUrl(formatted),
      '_blank',
      'noopener,noreferrer',
    );
  };

  const whatsappDirectUrl = buildWhatsAppEnquiryUrl(
    `Hello ${BRAND.name}, I would like to connect regarding your bamboo flutes.`,
  );

  return (
    <section
      id="contact"
      className="border-t border-gold/15 bg-gradient-to-b from-forest via-forest/95 to-charcoal py-20 text-ivory sm:py-28"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Get in Touch"
              title="LET'S TALK MUSIC"
              subtitle="Have a question or looking for a particular flute? We'd love to hear from you."
            />

            <div className="mt-8 space-y-4">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-gold/30 bg-charcoal/70 p-4 transition-colors hover:border-gold"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 text-gold">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-gold">
                      WhatsApp Concierge
                    </p>
                    <p className="mt-0.5 text-sm text-ivory">
                      Chat directly with Vinayak Flutes
                    </p>
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${CONTACT_CONFIG.email}`}
                className="flex items-center justify-between rounded-2xl border border-gold/20 bg-charcoal/60 p-4 transition-colors hover:border-gold/60"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/10 text-gold">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-gold">
                      Email
                    </p>
                    <p className="mt-0.5 text-sm text-ivory">
                      {CONTACT_CONFIG.email}
                    </p>
                  </div>
                </div>
              </a>

              {/* Social Links (rendered cleanly from central config) */}
              <div className="flex flex-wrap gap-3 pt-2">
                {CONTACT_CONFIG.instagramUrl ? (
                  <a
                    href={CONTACT_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-charcoal/65 px-4 py-2 text-xs uppercase tracking-[0.16em] text-ivory transition-colors hover:border-gold hover:text-gold"
                  >
                    <InstagramIcon className="h-4 w-4 text-gold" />
                    Instagram
                  </a>
                ) : (
                  <span
                    title="Configure instagramUrl in src/data/config.ts"
                    className="inline-flex items-center gap-2 rounded-full border border-gold/20 bg-charcoal/45 px-4 py-2 text-xs uppercase tracking-[0.16em] text-ivory-muted/65"
                  >
                    <InstagramIcon className="h-4 w-4 text-gold/65" />
                    Instagram (Link Pending)
                  </span>
                )}

                {CONTACT_CONFIG.youtubeUrl ? (
                  <a
                    href={CONTACT_CONFIG.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-charcoal/65 px-4 py-2 text-xs uppercase tracking-[0.16em] text-ivory transition-colors hover:border-gold hover:text-gold"
                  >
                    <YoutubeIcon className="h-4 w-4 text-gold" />
                    YouTube
                  </a>
                ) : (
                  <span
                    title="Configure youtubeUrl in src/data/config.ts"
                    className="inline-flex items-center gap-2 rounded-full border border-gold/20 bg-charcoal/45 px-4 py-2 text-xs uppercase tracking-[0.16em] text-ivory-muted/65"
                  >
                    <YoutubeIcon className="h-4 w-4 text-gold/65" />
                    YouTube (Link Pending)
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-gold/25 bg-charcoal/80 p-6 shadow-2xl backdrop-blur-md sm:p-9"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-medium uppercase tracking-[0.18em] text-gold"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName)
                        setErrors((p) => ({ ...p, fullName: undefined }));
                    }}
                    placeholder="Your full name"
                    className="mt-2 w-full rounded-xl border border-gold/25 bg-forest/30 px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/45 focus:border-gold focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-bamboo">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-medium uppercase tracking-[0.18em] text-gold"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email)
                        setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-gold/25 bg-forest/30 px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/45 focus:border-gold focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-bamboo">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[11px] font-medium uppercase tracking-[0.18em] text-gold"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone)
                        setErrors((p) => ({ ...p, phone: undefined }));
                    }}
                    placeholder="+91 98XXXXXXXX"
                    className="mt-2 w-full rounded-xl border border-gold/25 bg-forest/30 px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/45 focus:border-gold focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-bamboo">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[11px] font-medium uppercase tracking-[0.18em] text-gold"
                  >
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      if (errors.subject)
                        setErrors((p) => ({ ...p, subject: undefined }));
                    }}
                    placeholder="Scale guidance or flute enquiry"
                    className="mt-2 w-full rounded-xl border border-gold/25 bg-forest/30 px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/45 focus:border-gold focus:outline-none"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-bamboo">{errors.subject}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-medium uppercase tracking-[0.18em] text-gold"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message)
                      setErrors((p) => ({ ...p, message: undefined }));
                  }}
                  placeholder="Tell us about the flute or scale you are looking for..."
                  className="mt-2 w-full rounded-xl border border-gold/25 bg-forest/30 px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/45 focus:border-gold focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-bamboo">{errors.message}</p>
                )}
              </div>

              {preparedNotice && (
                <div className="mt-5 rounded-xl border border-gold/35 bg-forest/65 p-4 text-xs leading-relaxed text-ivory">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <div>
                      <p>
                        Your enquiry is validated and ready. Because no backend
                        mail server is connected yet, send it directly via
                        WhatsApp or your email app so it reaches us right away.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-3">
                        <Button
                          type="button"
                          size="sm"
                          variant="primary"
                          onClick={handleSendViaWhatsApp}
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          Send via WhatsApp
                        </Button>
                        <a
                          href={`mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(
                            subject,
                          )}&body=${encodeURIComponent(
                            `Name: ${fullName}\nPhone: ${phone}\n\n${message}`,
                          )}`}
                          className="inline-flex items-center gap-2 rounded-full border border-gold/35 px-4 py-2 text-xs uppercase tracking-[0.14em] text-ivory hover:border-gold"
                        >
                          <Mail className="h-3.5 w-3.5 text-gold" />
                          Open Email App
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6">
                <Button type="submit" size="lg" variant="primary">
                  <Send className="h-4 w-4" />
                  Prepare Enquiry
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
