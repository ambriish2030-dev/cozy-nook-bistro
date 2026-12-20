import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Phone, MessageCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { ImageFrame } from '../components/ImageFrame';
import { DisclosureNotice } from '../components/DisclosureNotice';
import { BUSINESS, SERVICES, buildWhatsAppUrl } from '../data/business';

export const ServicesPage: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Cozy Nook Bistro, I would like to enquire about dine-in seating or takeaway availability today.'
  );

  return (
    <>
      <PageMeta
        title="Dining & Services — Cozy Nook Bistro (CNB) · New Shimla"
        description="Explore Dine-In, Takeaway & Pickup, and Home Delivery options at Cozy Nook Bistro in BCS Market, New Shimla."
      />

      {/* Header */}
      <section className="border-b border-[#D8CCBA] bg-[#E9DFCE] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="How We Serve"
            title="Dine-In, Takeaway & Delivery Options"
            description="Convenient neighbourhood dining in BCS Market alongside counter takeaway and external delivery platform access."
          />
        </div>
      </section>

      {/* Alternating Service Bands */}
      <section className="bg-[#F5F0E7] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {SERVICES.map((service, index) => {
            const isEven = index % 2 === 1;
            const is16x9 = service.image.includes('ambience');

            return (
              <article
                key={service.id}
                className="grid items-center gap-10 rounded-sm border border-[#D8CCBA] bg-white p-6 sm:p-10 lg:grid-cols-12 lg:gap-12"
              >
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : ''}`}>
                  <ImageFrame
                    src={service.image}
                    alt={service.imageAlt}
                    aspect={is16x9 ? '16:9' : '4:3'}
                    width={is16x9 ? 1344 : 1152}
                    height={is16x9 ? 756 : 864}
                    caption="Illustrative AI-generated food and dining visual."
                  />
                </div>

                <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : ''}`}>
                  <p className="font-sans text-xs font-semibold tracking-[0.2em] text-[#B8734E] uppercase">
                    0{index + 1} · {service.subtitle}
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-semibold text-[#20372F] sm:text-4xl">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#252522]/85">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {service.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm text-[#252522]">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#B8734E]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 rounded-sm bg-[#F5F0E7] px-4 py-3 text-xs leading-relaxed text-[#252522]/80">
                    {service.note}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Hours & Action Band */}
      <section className="border-t border-[#D8CCBA] bg-[#20372F] py-16 text-[#F5F0E7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-sans text-xs font-semibold tracking-[0.2em] text-[#B8734E] uppercase">
                Hours &amp; Direct Enquiries
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
                Open Daily for Lunch, Coffee &amp; Dinner
              </h2>
              <div className="mt-4 flex items-center gap-3 text-base text-[#E9DFCE]">
                <Clock className="h-5 w-5 text-[#B8734E]" aria-hidden="true" />
                <span>{BUSINESS.hours}</span>
              </div>
              <p className="mt-2 text-xs text-[#E9DFCE]/75">{BUSINESS.hoursNotice}</p>
            </div>

            <div className="flex flex-col gap-3 rounded-sm border border-[#E9DFCE]/20 bg-[#172923] p-6 lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#E9DFCE]/90">
                No automated reservation or custom order cart is hosted on this demo site. Contact the bistro directly or visit the Swiggy ordering page.
              </p>
              <div className="mt-2 flex flex-wrap gap-3">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#B8734E] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#9D5D3B]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {BUSINESS.phoneDisplay}
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#E9DFCE]/35 px-4 py-2.5 text-sm font-medium text-[#F5F0E7] transition-colors hover:bg-[#20372F]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
              <Link
                to="/order-online"
                className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#B8734E] hover:underline"
              >
                Go to Order Online options
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <DisclosureNotice
            variant="dark"
            className="mt-10"
            title="Service Verification Note"
            body="Active dine-in, takeaway, and delivery options remain subject to confirmation with Cozy Nook Bistro before final live deployment."
          />
        </div>
      </section>
    </>
  );
};
