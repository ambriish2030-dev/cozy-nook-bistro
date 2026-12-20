import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Sparkles } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { ImageFrame } from '../components/ImageFrame';
import { DisclosureNotice } from '../components/DisclosureNotice';
import { BUSINESS } from '../data/business';

export const AboutPage: React.FC = () => {
  return (
    <>
      <PageMeta
        title="About the Concept — Cozy Nook Bistro (CNB) · New Shimla"
        description="Learn about the Cozy Nook Bistro website concept: neighbourhood hospitality in BCS Market, New Shimla, offering Indian, Indo-Chinese, and café-style dining."
      />

      {/* Page Header */}
      <section className="border-b border-[#D8CCBA] bg-[#E9DFCE] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="About Cozy Nook Bistro"
            title="A Welcoming Neighbourhood Table in New Shimla"
            description="An independent AMENTRA portfolio concept exploring how Cozy Nook Bistro can present its diverse dining identity online."
          />
        </div>
      </section>

      {/* Concept & Setting */}
      <section className="bg-[#F5F0E7] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="lg:col-span-6">
            <p className="font-sans text-xs font-semibold tracking-[0.2em] text-[#B8734E] uppercase">
              Independent Concept Narrative
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#20372F] sm:text-4xl">
              Everyday Dining Without Formal Pretence
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#252522]/85">
              <p>
                Positioned in BCS Market near Mahila Police Station in New Shimla, Cozy Nook Bistro (CNB) brings together the dishes people genuinely gather around—whether a quick hot coffee, a plate of steamed momos, a comforting bowl of thukpa, or a full North Indian meal.
              </p>
              <p>
                Rather than narrowing down to a single cuisine, CNB’s researched catalogue spans Indian curries, tandoori starters, biryanis, thalis, Indo-Chinese favourites, Continental plates, and café beverages—making it practical for mixed groups of residents, families, students, and Shimla visitors.
              </p>
            </div>
            <div className="mt-6 flex items-start gap-2.5 text-sm text-[#20372F]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B8734E]" aria-hidden="true" />
              <span>{BUSINESS.address}</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ImageFrame
              src="/images/cnb-bistro-interior.png"
              alt="AI-generated illustration of Cozy Nook Bistro interior concept with warm timber beams and forest green walls"
              aspect="16:9"
              width={1344}
              height={756}
              caption="Illustrative interior concept: Contemporary Himalayan Bistro (AI-generated image, not an actual photograph of CNB)."
            />
          </div>
        </div>
      </section>

      {/* Culinary Breadth */}
      <section className="border-y border-[#D8CCBA] bg-[#E9DFCE] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Culinary Breadth"
            title="Three Moods of the Bistro Kitchen"
            description="Concept summary reflecting the broad category mix identified in public delivery and business listings."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-sm border border-[#D8CCBA] bg-[#F5F0E7] p-6">
              <p className="font-serif text-sm font-semibold text-[#B8734E]">01 · Hearty Meals</p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#20372F]">
                North Indian &amp; Thalis
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#252522]/80">
                Complete vegetarian and deluxe non-vegetarian thalis sit alongside dal tadka, kadai paneer, tandoori starters, and aromatic biryanis.
              </p>
            </div>
            <div className="rounded-sm border border-[#D8CCBA] bg-[#F5F0E7] p-6">
              <p className="font-serif text-sm font-semibold text-[#B8734E]">02 · Hill-Town Comfort</p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#20372F]">
                Indo-Chinese, Momos &amp; Thukpa
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#252522]/80">
                Warm bowls of veg and chicken thukpa, steamed momos, fried rice, noodles, and chilli chicken suited to crisp Shimla weather.
              </p>
            </div>
            <div className="rounded-sm border border-[#D8CCBA] bg-[#F5F0E7] p-6">
              <p className="font-serif text-sm font-semibold text-[#B8734E]">03 · Casual Sips &amp; Bites</p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#20372F]">
                Café Snacks, Continental &amp; Desserts
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#252522]/80">
                Kathi rolls, chana bhatura, burgers, hummus falafel, pizzas, pasta, classic hot coffee, dalgona coffee, and pancakes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Concept Hospitality & Brand Note */}
      <section className="bg-[#F5F0E7] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <ImageFrame
              src="/images/cnb-dining-ambience.png"
              alt="AI-generated illustration of shared Indian dishes on a bistro dining table"
              aspect="16:9"
              width={1344}
              height={756}
              caption="Illustrative dining table hospitality concept (AI-generated image)."
            />
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <p className="inline-flex items-center gap-2 font-sans text-xs font-semibold tracking-[0.2em] text-[#B8734E] uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Concept Identity &amp; Philosophy
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#20372F] sm:text-4xl">
              Designed for Clarity, Warmth &amp; Local Discovery
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#252522]/85">
              This hospitality narrative and the “COZY NOOK · BISTRO · SHIMLA” wordmark are original creative concepts crafted by AMENTRA to demonstrate how a neighbourhood bistro can communicate its menu variety, location, and ordering options cleanly on mobile and desktop.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#252522]/75">
              No founding dates, ownership stories, awards, or unverified customer testimonials have been invented.
            </p>

            <div className="mt-7 flex flex-wrap gap-3.5">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 rounded-sm bg-[#20372F] px-5 py-2.5 text-sm font-medium text-[#F5F0E7] transition-colors hover:bg-[#172923]"
              >
                Explore Menu
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 rounded-sm border border-[#20372F] px-5 py-2.5 text-sm font-medium text-[#20372F] transition-colors hover:bg-[#E9DFCE]"
              >
                View Concept Gallery
              </Link>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
          <DisclosureNotice
            title="Important Portfolio & Accuracy Notice"
            body={`${BUSINESS.demoDisclosure} ${BUSINESS.aiImageDisclosure}`}
          />
        </div>
      </section>
    </>
  );
};
