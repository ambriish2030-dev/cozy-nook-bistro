import React from 'react';
import { Link } from 'react-router-dom';
import {
  ExternalLink,
  AlertCircle,
  Clock,
  Phone,
  MessageCircle,
  ArrowRight,
  UtensilsCrossed,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { DisclosureNotice } from '../components/DisclosureNotice';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';

export const OrderOnlinePage: React.FC = () => {
  const whatsappOrderEnquiry = buildWhatsAppUrl(
    'Hello Cozy Nook Bistro, I wanted to check dish availability for takeaway or local delivery.'
  );

  return (
    <>
      <PageMeta
        title="Order Online — Cozy Nook Bistro (CNB) · New Shimla"
        description="Access Cozy Nook Bistro's researched Swiggy listing, Zomato verification status, and direct phone or WhatsApp contact alternatives."
      />

      {/* Header */}
      <section className="border-b border-[#D8CCBA] bg-[#E9DFCE] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="External Delivery Partners"
            title="Order Online"
            description="Cozy Nook Bistro accepts online delivery orders through external partner platforms. This portfolio website does not host an internal shopping cart, checkout, or payment gateway."
          />
        </div>
      </section>

      {/* Platforms */}
      <section className="bg-[#F5F0E7] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Swiggy Card (Researched Link + Mandatory Availability Notice) */}
            <article className="flex flex-col justify-between rounded-sm border border-[#D8CCBA] bg-white p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-sm bg-[#20372F] px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[#F5F0E7] uppercase">
                    Researched Listing
                  </span>
                  <span className="text-xs font-medium text-[#B8734E]">South Shimla Listing</span>
                </div>

                <h2 className="mt-4 font-serif text-3xl font-semibold text-[#20372F]">Swiggy</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#252522]/85">
                  Cozy Nook Bistro appears on Swiggy under Indian &amp; Chinese cuisine, featuring biryanis, momos, rolls, burgers, Indo-Chinese plates, and coffees.
                </p>

                <div className="mt-5 rounded-sm border border-[#B8734E]/35 bg-[#F5F0E7] p-4 text-xs leading-relaxed text-[#252522]">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#B8734E]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#20372F]">Availability Notice</p>
                      <p className="mt-1 opacity-85">{BUSINESS.swiggyNotice}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-7 border-t border-[#E9DFCE] pt-6">
                <a
                  href={BUSINESS.swiggyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#B8734E] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#9D5D3B]"
                >
                  Open Swiggy Restaurant Listing
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>

            {/* Zomato Card (Explicitly Pending Verification) */}
            <article className="flex flex-col justify-between rounded-sm border border-[#D8CCBA] bg-white p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-sm border border-[#87917A]/50 bg-[#E9DFCE] px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[#252522] uppercase">
                    Pending Verification
                  </span>
                  <span className="text-xs font-medium text-[#87917A]">URL Not Yet Confirmed</span>
                </div>

                <h2 className="mt-4 font-serif text-3xl font-semibold text-[#20372F]">Zomato</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#252522]/85">
                  Zomato was identified as an online platform in business research, but the exact verified Zomato ordering URL for Cozy Nook Bistro has not been supplied yet.
                </p>

                <div className="mt-5 rounded-sm border border-[#D8CCBA] bg-[#F5F0E7] p-4 text-xs leading-relaxed text-[#252522]">
                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#87917A]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#20372F]">Why No Direct Link Appears Here</p>
                      <p className="mt-1 opacity-85">{BUSINESS.zomatoNotice}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-7 border-t border-[#E9DFCE] pt-6">
                <div className="flex flex-wrap gap-3">
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#20372F] px-4 py-3 text-sm font-medium text-[#F5F0E7] transition-colors hover:bg-[#172923]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Call Instead
                  </a>
                  <Link
                    to="/menu"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm border border-[#20372F] px-4 py-3 text-sm font-medium text-[#20372F] transition-colors hover:bg-[#E9DFCE]"
                  >
                    <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
                    View Menu
                  </Link>
                </div>
              </div>
            </article>
          </div>

          {/* Direct Phone & WhatsApp Alternative */}
          <div className="mt-12 rounded-sm border border-[#D8CCBA] bg-[#20372F] p-6 text-[#F5F0E7] sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-sans text-xs font-semibold tracking-[0.2em] text-[#B8734E] uppercase">
                  Takeaway &amp; Direct Enquiries
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold">
                  Outside Delivery Coverage or Prefer Counter Pickup?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#E9DFCE]/85">
                  Call {BUSINESS.phoneDisplay} or open a WhatsApp enquiry to ask about current dishes and takeaway readiness from BCS Market, New Shimla ({BUSINESS.hours}).
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#B8734E] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#9D5D3B]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {BUSINESS.phoneDisplay}
                </a>
                <a
                  href={whatsappOrderEnquiry}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#E9DFCE]/35 px-5 py-3 text-sm font-medium text-[#F5F0E7] transition-colors hover:bg-[#172923]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Enquiry
                </a>
              </div>
            </div>
          </div>

          <DisclosureNotice
            className="mt-8"
            title="Ordering & Demo Disclaimer"
            body="Direct WhatsApp ordering acceptance and final platform links require confirmation from Cozy Nook Bistro before any real client launch. No online ordering backend or payment system operates on this demo."
          />

          <div className="mt-6 text-right">
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#20372F] hover:text-[#B8734E]"
            >
              Read about Dine-In &amp; Takeaway Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
