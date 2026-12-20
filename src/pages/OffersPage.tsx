import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ArrowRight, Sparkles } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { ImageFrame } from '../components/ImageFrame';
import { DisclosureNotice } from '../components/DisclosureNotice';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';
import { CONCEPT_OFFERS } from '../data/offers';

export const OffersPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Illustrative Offers & Meal Highlights — Cozy Nook Bistro (CNB)"
        description="Illustrative portfolio concept demonstrating meal highlights and pairings for Cozy Nook Bistro in New Shimla. Not active restaurant discounts."
      />

      {/* Header */}
      <section className="border-b border-[#D8CCBA] bg-[#E9DFCE] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Illustrative Showcase"
            title="Meal Highlights & Promotional Concepts"
            description="Portfolio demonstration showing how Cozy Nook Bistro can spotlight popular thalis, pairings, and shared meals."
          />

          <DisclosureNotice
            className="mt-8"
            title="Important Disclosure — Illustrative Concepts Only"
            body="These cards are conceptual layout demonstrations created for the independent AMENTRA portfolio demo. They do not represent active restaurant discounts, bundle pricing, or confirmed promotional offers. Displayed item rates reflect researched sample menu prices subject to confirmation."
          />
        </div>
      </section>

      {/* Concept Offer Cards */}
      <section className="bg-[#F5F0E7] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {CONCEPT_OFFERS.map((offer) => (
              <article
                key={offer.id}
                className="flex flex-col overflow-hidden rounded-sm border border-[#D8CCBA] bg-white"
              >
                <div className="relative">
                  <ImageFrame
                    src={offer.image}
                    alt={offer.imageAlt}
                    aspect="4:3"
                    width={1152}
                    height={864}
                    className="[&>div]:rounded-none [&>div]:border-0"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-sm bg-[#20372F]/92 px-3 py-1 text-[11px] font-medium tracking-wide text-[#F5F0E7]">
                    <Sparkles className="h-3 w-3 text-[#B8734E]" aria-hidden="true" />
                    {offer.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h2 className="font-serif text-2xl font-semibold text-[#20372F] sm:text-3xl">
                      {offer.title}
                    </h2>
                    <p className="mt-1 text-sm font-medium text-[#B8734E]">{offer.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#252522]/85">
                      {offer.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#E9DFCE] pt-4 text-sm text-[#252522]">
                      {offer.featuredItems.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8734E]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E9DFCE] pt-5">
                    <a
                      href={buildWhatsAppUrl(offer.whatsappPrompt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm bg-[#20372F] px-4 py-2 text-xs font-medium tracking-wide text-[#F5F0E7] transition-colors hover:bg-[#172923] sm:text-sm"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Enquire via WhatsApp
                    </a>
                    <Link
                      to="/menu"
                      className="inline-flex items-center gap-1.5 rounded-sm border border-[#D8CCBA] px-4 py-2 text-xs font-medium text-[#20372F] transition-colors hover:bg-[#E9DFCE] sm:text-sm"
                    >
                      View Full Menu
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Desserts Feature Banner */}
          <div className="mt-12 grid items-center gap-8 rounded-sm border border-[#D8CCBA] bg-[#E9DFCE] p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ImageFrame
                src="/images/cnb-dessert.png"
                alt="AI-generated illustration of chocolate pancakes topped with vanilla ice cream and fresh berries"
                aspect="4:3"
                width={1152}
                height={864}
                caption="Illustrative dessert highlight (AI-generated visual)."
              />
            </div>
            <div className="lg:col-span-7">
              <p className="font-sans text-xs font-semibold tracking-[0.2em] text-[#B8734E] uppercase">
                Illustrative Concept · Café &amp; Sweet Finishes
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#20372F]">
                Looking for Current Specials or Custom Group Orders?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#252522]/85">
                Since active promotions and seasonal desserts change frequently, visitors can confirm what is fresh from the kitchen directly by phone or on Swiggy.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#B8734E] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#9D5D3B]"
                >
                  Call {BUSINESS.phoneDisplay}
                </a>
                <Link
                  to="/order-online"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#20372F] px-5 py-2.5 text-sm font-medium text-[#20372F] transition-colors hover:bg-[#F5F0E7]"
                >
                  Check Order Online
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
