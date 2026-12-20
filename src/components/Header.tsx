import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { BUSINESS } from '../data/business';

const PRIMARY_NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/menu', label: 'Menu' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/services', label: 'Services' },
  { to: '/offers', label: 'Offers' },
  { to: '/contact', label: 'Contact' },
];

export const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#D8CCBA]/80 bg-[#F5F0E7]/95 backdrop-blur-sm">
      {/* Subtle top demo disclosure & hours bar */}
      <div className="bg-[#20372F] px-4 py-1.5 text-[11px] text-[#E9DFCE] sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <p className="tracking-wide">
            <span className="font-semibold text-[#F5F0E7]">AMENTRA Portfolio Concept</span>
            <span className="mx-2 text-[#87917A]">·</span>
            <span className="opacity-90">Independent Demo for Cozy Nook Bistro, New Shimla</span>
          </p>
          <div className="hidden items-center gap-4 md:flex">
            <span className="opacity-85">{BUSINESS.hoursShort}</span>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-[#F5F0E7] transition-colors hover:text-[#B8734E]"
            >
              <Phone className="h-3 w-3 text-[#B8734E]" aria-hidden="true" />
              {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to="/" aria-label="Cozy Nook Bistro Home">
          <BrandMark variant="dark" compact />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex">
          {PRIMARY_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium tracking-wide transition-colors ${
                  isActive
                    ? 'text-[#20372F] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#B8734E]'
                    : 'text-[#252522]/80 hover:text-[#20372F]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <NavLink
            to="/order-online"
            className={({ isActive }) =>
              `inline-flex items-center gap-1.5 rounded-sm px-4 py-2 text-sm font-medium tracking-wide transition-colors ${
                isActive
                  ? 'bg-[#B8734E] text-white'
                  : 'bg-[#20372F] text-[#F5F0E7] hover:bg-[#172923]'
              }`
            }
          >
            Order Online
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </NavLink>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#D8CCBA] bg-white text-[#20372F] transition-colors hover:bg-[#E9DFCE] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="border-t border-[#D8CCBA] bg-[#F5F0E7] px-4 pb-6 pt-3 lg:hidden"
        >
          <div className="flex flex-col space-y-1">
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-sm px-3 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#20372F] text-[#F5F0E7]'
                      : 'text-[#252522] hover:bg-[#E9DFCE]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/order-online"
              className={({ isActive }) =>
                `mt-2 inline-flex items-center justify-between rounded-sm px-3 py-2.5 text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-[#9D5D3B] text-white'
                    : 'bg-[#B8734E] text-white hover:bg-[#9D5D3B]'
                }`
              }
            >
              <span>Order Online</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </NavLink>
          </div>

          <div className="mt-4 border-t border-[#D8CCBA] pt-4 text-xs text-[#252522]/80">
            <p className="font-medium text-[#20372F]">{BUSINESS.hours}</p>
            <a
              href={BUSINESS.phoneHref}
              className="mt-2 inline-flex items-center gap-2 font-medium text-[#B8734E]"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              Call {BUSINESS.phoneDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
