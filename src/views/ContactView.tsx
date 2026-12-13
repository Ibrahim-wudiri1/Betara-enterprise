import React, { useEffect, useState } from 'react';
import { Check, CheckCircle2, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { COMPANY_INFO, MEDIA_ASSETS } from '../data/companyData';
import { SafeImage } from '../components/SafeImage';

interface ContactViewProps {
  presetTopic?: string;
}

const INQUIRY_TOPICS = [
  'Bulk Feed Order',
  'NGO & Corporate Aggregation',
  'Investment & Partnership',
  'Crop Residue Supplier',
  'General Inquiry',
] as const;

const FEED_PRODUCTS = [
  'Sorghum Stalks',
  'Groundnut Hay',
  'Cowpea Husks',
  'Multiple Feed Types (Sold Separately)',
] as const;

const AGGREGATION_CROP_OPTIONS = [
  'Soya Beans',
  'Maize',
  'Groundnut',
  'Millet',
  'Rice',
  'Multi-Crop Aggregation Program',
] as const;

export function ContactView({ presetTopic }: ContactViewProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<string>('Bulk Feed Order');
  const [productInterest, setProductInterest] = useState<string>('Sorghum Stalks');
  const [bagQuantity, setBagQuantity] = useState('');
  const [organizationName, setOrganizationName] = useState('');
  const [aggregationCrop, setAggregationCrop] = useState<string>('Soya Beans');
  const [aggregationVolume, setAggregationVolume] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedPayload, setSubmittedPayload] = useState<{
    mailtoUrl: string;
    subject: string;
    body: string;
  } | null>(null);
  const [copiedField, setCopiedField] = useState<'message' | 'email' | null>(null);

  useEffect(() => {
    if (!presetTopic) return;
    if (
      presetTopic === 'Sorghum Stalks' ||
      presetTopic === 'Groundnut Hay' ||
      presetTopic === 'Cowpea Husks'
    ) {
      setTopic('Bulk Feed Order');
      setProductInterest(presetTopic);
    } else if (
      presetTopic === 'Soya Beans' ||
      presetTopic === 'Maize' ||
      presetTopic === 'Groundnut' ||
      presetTopic === 'Millet' ||
      presetTopic === 'Rice'
    ) {
      setTopic('NGO & Corporate Aggregation');
      setAggregationCrop(presetTopic);
    } else if (presetTopic === 'NGO & Corporate Aggregation') {
      setTopic('NGO & Corporate Aggregation');
      setAggregationCrop('Multi-Crop Aggregation Program');
    } else if (INQUIRY_TOPICS.includes(presetTopic as (typeof INQUIRY_TOPICS)[number])) {
      setTopic(presetTopic);
    }
  }, [presetTopic]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!trimmedPhone && !trimmedEmail) {
      setError('Please provide a phone number or email address so we can reply.');
      return;
    }
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (trimmedMsg.length < 10) {
      setError('Please enter a message of at least 10 characters.');
      return;
    }

    setError('');

    const subject = `[BME Website] ${topic}${
      topic === 'Bulk Feed Order'
        ? ` — ${productInterest}`
        : topic === 'NGO & Corporate Aggregation'
          ? ` — ${aggregationCrop}`
          : ''
    } (${trimmedName})`;

    const lines = [
      `Hello Betara Muhammad Enterprises (${COMPANY_INFO.ceo}),`,
      '',
      `Inquiry Category: ${topic}`,
      ...(topic === 'Bulk Feed Order'
        ? [
            `Feed Product: ${productInterest}`,
            `Estimated Bags / Quantity: ${bagQuantity.trim() || 'To be discussed'}`,
          ]
        : []),
      ...(topic === 'NGO & Corporate Aggregation'
        ? [
            `Organization / Company: ${organizationName.trim() || 'Not provided'}`,
            `Target Aggregation Crop: ${aggregationCrop}`,
            `Estimated Volume (Bags / Tonnes): ${aggregationVolume.trim() || 'To be discussed'}`,
          ]
        : []),
      `Sender Name: ${trimmedName}`,
      `Phone Number: ${trimmedPhone || 'Not provided'}`,
      `Email Address: ${trimmedEmail || 'Not provided'}`,
      '',
      'Message:',
      trimmedMsg,
    ];

    const body = lines.join('\n');
    const mailtoUrl = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setSubmittedPayload({ mailtoUrl, subject, body });

    // Trigger visitor's default email app with pre-filled details
    window.location.href = mailtoUrl;
  };

  const handleCopy = async (text: string, type: 'message' | 'email') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(type);
      setTimeout(() => setCopiedField(null), 2500);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      <header className="max-w-3xl space-y-4">
        <p className="text-xs font-medium text-[#0D5C2E] uppercase tracking-wider">
          Contact &amp; Feed Inquiries
        </p>
        <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#1E2923] tracking-tight">
          Order Animal Feed or Discuss a Strategic Partnership
        </h1>
        <p className="text-base sm:text-lg text-[#526058] leading-relaxed">
          Send an inquiry directly to {COMPANY_INFO.ceo} at{' '}
          <a
            href={`mailto:${COMPANY_INFO.email}`}
            className="text-[#0D5C2E] font-medium underline underline-offset-4"
          >
            {COMPANY_INFO.email}
          </a>{' '}
          or call{' '}
          <a
            href={COMPANY_INFO.phoneHref}
            className="text-[#0D5C2E] font-mono font-medium underline underline-offset-4 tabular-nums"
          >
            {COMPANY_INFO.phone}
          </a>
          .
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Column */}
        <div className="lg:col-span-7 bg-white border border-[#E4E0D5] rounded-2xl p-6 sm:p-8 lg:p-10 space-y-6">
          {submittedPayload ? (
            <div className="space-y-6" role="status">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-[#0D5C2E]/5 border border-[#0D5C2E]/20">
                <CheckCircle2 className="w-5 h-5 text-[#0D5C2E] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <h2 className="font-display font-bold text-lg text-[#1E2923]">
                    Your email draft is ready for {COMPANY_INFO.email}
                  </h2>
                  <p className="text-sm text-[#526058]">
                    Your email application was prompted to open with this pre-filled message. If your device does not have a default mail app configured, copy the message below or tap Open Email App.
                  </p>
                </div>
              </div>

              <div className="bg-[#FAF9F6] border border-[#E4E0D5] rounded-xl p-4 space-y-2">
                <p className="text-xs font-mono text-[#526058]">
                  To: {COMPANY_INFO.email}
                </p>
                <p className="text-xs font-mono text-[#526058]">
                  Subject: {submittedPayload.subject}
                </p>
                <pre className="text-xs text-[#1E2923] whitespace-pre-wrap font-sans leading-relaxed pt-2 border-t border-[#E4E0D5]">
                  {submittedPayload.body}
                </pre>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={submittedPayload.mailtoUrl}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#0D5C2E] text-white text-sm font-semibold rounded-lg hover:bg-[#094220] transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Open Email App</span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      `To: ${COMPANY_INFO.email}\nSubject: ${submittedPayload.subject}\n\n${submittedPayload.body}`,
                      'message'
                    )
                  }
                  className="inline-flex items-center gap-2 px-4 py-3 bg-[#F3F1EA] text-[#1E2923] text-sm font-semibold rounded-lg hover:bg-[#E4E0D5] transition-colors cursor-pointer"
                >
                  {copiedField === 'message' ? (
                    <Check className="w-4 h-4 text-[#0D5C2E]" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{copiedField === 'message' ? 'Copied Message' : 'Copy Message'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSubmittedPayload(null)}
                  className="px-4 py-3 text-sm font-medium text-[#526058] hover:text-[#1E2923] cursor-pointer"
                >
                  Edit Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#1E2923]">
                    Full Name <span className="text-[#0D5C2E]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Musa Ibrahim"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E0D5] rounded-lg text-[#1E2923] focus:outline-none focus:ring-2 focus:ring-[#0D5C2E]/25 focus:border-[#0D5C2E]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-[#1E2923]">
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 08012345678"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E0D5] rounded-lg text-[#1E2923] focus:outline-none focus:ring-2 focus:ring-[#0D5C2E]/25 focus:border-[#0D5C2E]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[#1E2923]">
                    Your Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E0D5] rounded-lg text-[#1E2923] focus:outline-none focus:ring-2 focus:ring-[#0D5C2E]/25 focus:border-[#0D5C2E]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-topic" className="block text-sm font-medium text-[#1E2923]">
                    Inquiry Type
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E0D5] rounded-lg text-[#1E2923] focus:outline-none focus:ring-2 focus:ring-[#0D5C2E]/25 focus:border-[#0D5C2E]"
                  >
                    {INQUIRY_TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {topic === 'Bulk Feed Order' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-[#F3F1EA] border border-[#E4E0D5]">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-product"
                      className="block text-sm font-medium text-[#1E2923]"
                    >
                      Feed Product
                    </label>
                    <select
                      id="contact-product"
                      value={productInterest}
                      onChange={(e) => setProductInterest(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E0D5] rounded-lg text-[#1E2923] focus:outline-none focus:ring-2 focus:ring-[#0D5C2E]/25 focus:border-[#0D5C2E]"
                    >
                      {FEED_PRODUCTS.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-quantity"
                      className="block text-sm font-medium text-[#1E2923]"
                    >
                      Estimated Bags / Volume
                    </label>
                    <input
                      id="contact-quantity"
                      type="text"
                      value={bagQuantity}
                      onChange={(e) => setBagQuantity(e.target.value)}
                      placeholder="e.g. 25 bags or 1 truckload"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E0D5] rounded-lg text-[#1E2923] focus:outline-none focus:ring-2 focus:ring-[#0D5C2E]/25 focus:border-[#0D5C2E]"
                    />
                  </div>
                </div>
              )}

              {topic === 'NGO & Corporate Aggregation' && (
                <div className="space-y-4 p-4 rounded-xl bg-[#F3F1EA] border border-[#E4E0D5]">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-organization"
                      className="block text-sm font-medium text-[#1E2923]"
                    >
                      NGO / Company Name
                    </label>
                    <input
                      id="contact-organization"
                      type="text"
                      value={organizationName}
                      onChange={(e) => setOrganizationName(e.target.value)}
                      placeholder="e.g. North-East Agro Partners or Humanitarian NGO"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E0D5] rounded-lg text-[#1E2923] focus:outline-none focus:ring-2 focus:ring-[#0D5C2E]/25 focus:border-[#0D5C2E]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-aggregation-crop"
                        className="block text-sm font-medium text-[#1E2923]"
                      >
                        Target Farm Product
                      </label>
                      <select
                        id="contact-aggregation-crop"
                        value={aggregationCrop}
                        onChange={(e) => setAggregationCrop(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E0D5] rounded-lg text-[#1E2923] focus:outline-none focus:ring-2 focus:ring-[#0D5C2E]/25 focus:border-[#0D5C2E]"
                      >
                        {AGGREGATION_CROP_OPTIONS.map((crop) => (
                          <option key={crop} value={crop}>
                            {crop}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-aggregation-volume"
                        className="block text-sm font-medium text-[#1E2923]"
                      >
                        Target Volume (Bags / Tonnes)
                      </label>
                      <input
                        id="contact-aggregation-volume"
                        type="text"
                        value={aggregationVolume}
                        onChange={(e) => setAggregationVolume(e.target.value)}
                        placeholder="e.g. 500 bags (50kg) or 25 metric tonnes"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E0D5] rounded-lg text-[#1E2923] focus:outline-none focus:ring-2 focus:ring-[#0D5C2E]/25 focus:border-[#0D5C2E]"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block text-sm font-medium text-[#1E2923]">
                  Message <span className="text-[#0D5C2E]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us your delivery location, livestock needs, or partnership inquiry..."
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E0D5] rounded-lg text-[#1E2923] focus:outline-none focus:ring-2 focus:ring-[#0D5C2E]/25 focus:border-[#0D5C2E]"
                />
              </div>

              {error && (
                <p className="text-sm font-medium text-red-700" role="alert">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#526058]">
                  Opens your email app addressed to{' '}
                  <span className="font-mono text-[#1E2923]">{COMPANY_INFO.email}</span>
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#0D5C2E] text-white text-sm font-semibold rounded-lg hover:bg-[#094220] transition-colors cursor-pointer min-h-[46px]"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Send Email Message</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Direct Office Information Column */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="bg-[#F3F1EA] border border-[#E4E0D5] rounded-2xl p-6 sm:p-8 space-y-5">
            <h2 className="font-display font-bold text-xl text-[#1E2923]">
              Head Office &amp; Leadership
            </h2>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#0D5C2E] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#1E2923]">Head Office</p>
                  <p className="text-[#526058]">{COMPANY_INFO.headOffice}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#0D5C2E] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#1E2923]">Telephone (Direct)</p>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="font-mono text-[#0D5C2E] hover:underline tabular-nums"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#0D5C2E] shrink-0 mt-1" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="font-semibold text-[#1E2923]">Official Email</p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="font-mono text-[#0D5C2E] hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(COMPANY_INFO.email, 'email')}
                      className="text-xs px-2 py-0.5 rounded bg-white border border-[#E4E0D5] text-[#526058] hover:text-[#1E2923] cursor-pointer"
                    >
                      {copiedField === 'email' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E4E0D5] text-xs text-[#526058] space-y-1">
              <p>Chief Executive Officer: {COMPANY_INFO.ceo}</p>
              <p className="font-mono">Registration No: {COMPANY_INFO.registrationNumber}</p>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-[#E4E0D5] bg-white">
            <div className="aspect-[16/10] w-full">
              <SafeImage
                src={MEDIA_ASSETS[9].path}
                alt="Betara Muhammad Enterprises field sourcing partnership in Borno South"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4">
              <p className="text-xs font-medium text-[#1E2923]">
                Weekly supply available at Biu Market &amp; regional dispatch across North-East Nigeria.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
