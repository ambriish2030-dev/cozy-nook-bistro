import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';

export const NotFoundPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="Page Not Found — Cozy Nook Bistro (CNB)"
        description="The requested page could not be found on the Cozy Nook Bistro portfolio demonstration."
      />
      <section className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <p className="font-sans text-xs font-semibold tracking-[0.2em] text-[#B8734E] uppercase">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 font-serif text-4xl font-semibold text-[#20372F] sm:text-5xl">
          This Page Isn’t on the Menu
        </h1>
        <p className="mt-4 text-base text-[#252522]/80">
          Return to the Cozy Nook Bistro homepage or browse the menu, gallery, and contact pages.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-sm bg-[#20372F] px-5 py-2.5 text-sm font-medium text-[#F5F0E7] hover:bg-[#172923]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 rounded-sm border border-[#20372F] px-5 py-2.5 text-sm font-medium text-[#20372F] hover:bg-[#E9DFCE]"
          >
            Explore Menu
          </Link>
        </div>
      </section>
    </>
  );
};
