import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Instagram,
  ExternalLink,
  Navigation,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { DisclosureNotice } from '../components/DisclosureNotice';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';

const ENQUIRY_TOPICS = [
  'Menu & Dish Availability',
  'Dine-In Timing & Seating Info',
  'Takeaway / Counter Pickup',
  'General Bistro Enquiry',
];

export const ContactPage: React.FC = () => {
  const [topic, setTopic] = useState(ENQUIRY_TOPICS[0]);
  const [customNote, setCustomNote] = useState('');

  const compiledMessage = customNote.trim()
    ? `Hello Cozy Nook Bistro (${topic}): ${customNote.trim()}`
    : `Hello Cozy Nook Bistro, I have an enquiry regarding ${topic}.`;

  const whatsappHref = buildWhatsAppUrl(compiledMessage);

  return (
    <>
      <PageMeta
        title="Contact & Directions — Cozy Nook Bistro (CNB) · New Shimla"
        description="Find Cozy Nook Bistro in BCS Market, New Shimla. View address details, opening hours, click-to-call phone link, WhatsApp contact, and Google Maps location."
      />

      {/* Header */}
      <section className="border-b border-[#D8CCBA] bg-[#E9DFCE] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Reach & Visit"
            title="Location, Hours & Direct Contact"
            description="Located near Mahila Police Station in BCS Market, New Shimla. Reach the bistro directly by phone or WhatsApp—no unverified email address is published."
          />
        </div>
      </section>

      {/* Contact Details + WhatsApp Composer */}
      <section className="bg-[#F5F0E7] py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Direct Information Card */}
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-sm border border-[#D8CCBA] bg-white p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-[#20372F] sm:text-3xl">
                Bistro Details
              </h2>

              <dl className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#B8734E]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#20372F]">Working Address</dt>
                    <dd className="mt-1 leading-relaxed text-[#252522]/85">{BUSINESS.address}</dd>
                    <dd className="mt-1.5 text-xs text-[#252522]/65">{BUSINESS.pinNotice}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#B8734E]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#20372F]">Telephone &amp; WhatsApp</dt>
                    <dd className="mt-1">
                      <a
                        href={BUSINESS.phoneHref}
                        className="text-base font-semibold text-[#20372F] underline decoration-[#B8734E] underline-offset-4 hover:text-[#B8734E]"
                      >
                        {BUSINESS.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#B8734E]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#20372F]">Listed Opening Hours</dt>
                    <dd className="mt-1 text-[#252522]/85">{BUSINESS.hours}</dd>
                    <dd className="mt-1 text-xs text-[#252522]/65">{BUSINESS.hoursNotice}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Instagram className="mt-0.5 h-5 w-5 shrink-0 text-[#B8734E]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#20372F]">Instagram Reference</dt>
                    <dd className="mt-1">
                      <a
                        href={BUSINESS.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-[#20372F] hover:text-[#B8734E]"
                      >
                        {BUSINESS.instagramHandle}
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-[#E9DFCE] pt-6">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#20372F] px-5 py-2.5 text-sm font-medium text-[#F5F0E7] transition-colors hover:bg-[#172923]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call Bistro
                </a>
                <a
                  href={BUSINESS.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#20372F] px-5 py-2.5 text-sm font-medium text-[#20372F] transition-colors hover:bg-[#E9DFCE]"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  Get Directions
                </a>
                <a
                  href={BUSINESS.googleListingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#D8CCBA] px-4 py-2.5 text-sm font-medium text-[#252522] transition-colors hover:bg-[#E9DFCE]"
                >
                  Google Business Ref
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Transparent WhatsApp Message Composer (Replaces fake contact forms) */}
          <div className="lg:col-span-6">
            <div className="rounded-sm border border-[#D8CCBA] bg-white p-6 sm:p-8">
              <p className="font-sans text-xs font-semibold tracking-[0.2em] text-[#B8734E] uppercase">
                Direct Messaging Action
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-[#20372F] sm:text-3xl">
                Send a WhatsApp Enquiry
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#252522]/80">
                Choose a topic and add a quick note to launch WhatsApp with a pre-filled message addressed to {BUSINESS.phoneDisplay}.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <span className="block text-xs font-semibold tracking-wider text-[#20372F] uppercase">
                    Enquiry Topic
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {ENQUIRY_TOPICS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                          topic === item
                            ? 'bg-[#20372F] text-[#F5F0E7]'
                            : 'border border-[#D8CCBA] bg-[#F5F0E7] text-[#252522] hover:bg-[#E9DFCE]'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="whatsapp-note"
                    className="block text-xs font-semibold tracking-wider text-[#20372F] uppercase"
                  >
                    Optional Note
                  </label>
                  <textarea
                    id="whatsapp-note"
                    rows={3}
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    placeholder="E.g., asking if Veg Thali and Momos are available around 2:00 PM..."
                    className="mt-2 w-full rounded-sm border border-[#D8CCBA] bg-[#F5F0E7]/60 p-3 text-sm text-[#252522] placeholder:text-[#252522]/45"
                  />
                </div>

                <div className="rounded-sm border border-[#E9DFCE] bg-[#F5F0E7] p-3.5 text-xs text-[#252522]/80">
                  <span className="font-semibold text-[#20372F]">Message preview: </span>
                  {compiledMessage}
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#B8734E] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#9D5D3B]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Open in WhatsApp
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <p className="text-xs leading-relaxed text-[#252522]/65">
                  {BUSINESS.whatsappNote}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Google Maps Embed Section */}
        <div className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-sm border border-[#D8CCBA] bg-white">
            <div className="flex flex-col justify-between gap-3 border-b border-[#E9DFCE] px-6 py-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#20372F]">
                  Location Map — BCS Market, New Shimla
                </h2>
                <p className="text-xs text-[#252522]/70">
                  Address-based Google Maps preview. Exact storefront pin coordinates must be verified with the owner prior to live deployment.
                </p>
              </div>
              <a
                href={BUSINESS.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#B8734E] hover:underline"
              >
                Open in Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="aspect-video w-full bg-[#E9DFCE] md:aspect-[21/9]">
              <iframe
                title="Map showing BCS Market, New Shimla, Himachal Pradesh 171009"
                src={BUSINESS.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
                allowFullScreen
              />
            </div>
          </div>

          <DisclosureNotice
            className="mt-8"
            title="Contact & Pin Verification Notice"
            body="No official restaurant email address is available in research records and none has been invented. Address PIN code (171009 vs 171002) and WhatsApp delivery require owner confirmation."
          />
        </div>
      </section>
    </>
  );
};
