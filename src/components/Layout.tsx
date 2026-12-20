
import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { ScrollToTop } from './ScrollToTop';
import { Preloader } from './Preloader';

export const Layout: React.FC = () => {
  return (
    <>
      <Preloader />

      <div className="flex min-h-screen flex-col bg-[#F5F0E7] text-[#252522]">
        <ScrollToTop />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-[#20372F] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#F5F0E7]"
        >
          Skip to main content
        </a>

        <Header />

        <main id="main-content" className="flex-1">
          <Outlet />
        </main>

        <Footer />
      </div>
    </>
  );
};
