import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, Instagram, MessageCircle, ExternalLink } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';

const FOOTER_PAGES = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Concept' },
  { to: '/menu', label: 'Menu' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/services', label: 'Services' },
  { to: '/offers', label: 'Illustrative Offers' },
  { to: '/contact', label: 'Contact & Map' },
  { to: '/order-online', label: 'Order Online' },
];

export const Footer: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Cozy Nook Bistro, I saw your menu and would like to enquire about dining or takeaway.'
  );

  return (
    <footer className="border-t border-[#20372F]/20 bg-[#20372F] text-[#E9DFCE]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label="Cozy Nook Bistro Home">
              <BrandMark variant="light" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#E9DFCE]/85">
              {BUSINESS.positioning}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 rounded-sm border border-[#E9DFCE]/25 px-3.5 py-2 text-xs font-medium text-[#F5F0E7] transition-colors hover:border-[#B8734E] hover:bg-[#B8734E]"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {BUSINESS.phoneDisplay}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-[#E9DFCE]/25 px-3.5 py-2 text-xs font-medium text-[#F5F0E7] transition-colors hover:border-[#B8734E] hover:bg-[#B8734E]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-[#87917A] uppercase">
              Explore Pages
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm md:grid-cols-1">
              {FOOTER_PAGES.map((page) => (
                <li key={page.to}>
                  <Link
                    to={page.to}
                    className="text-[#E9DFCE]/85 transition-colors hover:text-[#F5F0E7] hover:underline hover:decoration-[#B8734E] hover:underline-offset-4"
                  >
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Hours */}
          <div className="lg:col-span-5">
            <h2 className="font-sans text-xs font-semibold tracking-[0.2em] text-[#87917A] uppercase">
              Location & Listed Hours
            </h2>
            <ul className="mt-4 space-y-3.5 text-sm text-[#E9DFCE]/90">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B8734E]" aria-hidden="true" />
                <div>
                  <p>{BUSINESS.address}</p>
                  <p className="mt-1 text-xs text-[#E9DFCE]/65">
                    PIN code (171009 vs 171002) and exact map pin subject to owner confirmation.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B8734E]" aria-hidden="true" />
                <div>
                  <p>{BUSINESS.hours}</p>
                  <p className="mt-0.5 text-xs text-[#E9DFCE]/65">
                    Listed schedule; please confirm before visiting.
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="h-4 w-4 shrink-0 text-[#B8734E]" aria-hidden="true" />
                <a
                  href={BUSINESS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#F5F0E7] transition-colors hover:text-[#B8734E]"
                >
                  {BUSINESS.instagramHandle}
                  <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Mandatory Demo & AI-Image Disclosures */}
        <div className="mt-12 border-t border-[#E9DFCE]/15 pt-8">
          <div className="grid gap-4 rounded-sm bg-[#172923] p-4 text-xs leading-relaxed text-[#E9DFCE]/80 md:grid-cols-2">
            <p>
              <span className="font-semibold text-[#F5F0E7]">Portfolio Disclosure: </span>
              {BUSINESS.demoDisclosure}
            </p>
            <p>
              <span className="font-semibold text-[#F5F0E7]">Visual Media Notice: </span>
              {BUSINESS.aiImageDisclosure}
            </p>
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-2 text-xs text-[#E9DFCE]/65 sm:flex-row sm:items-center">
            <p>Cozy Nook Bistro (CNB) · Independent Concept Demo by AMENTRA</p>
            <p>BCS Market, New Shimla, Himachal Pradesh</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
