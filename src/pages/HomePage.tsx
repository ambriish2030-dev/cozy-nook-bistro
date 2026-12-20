import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin, Phone, Utensils, ShoppingBag, Truck, MessageCircle } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { ImageFrame } from '../components/ImageFrame';
import { DisclosureNotice } from '../components/DisclosureNotice';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';
import { MENU_CATEGORIES } from '../data/menu';

const FEATURED_HIGHLIGHTS = [
  {
    name: 'Deluxe Non-Veg Thali',
    category: 'Thalis & Combos',
    price: '₹499',
    note: 'Multi-dish non-vegetarian platter for hearty midday or evening meals.',
    image: '/images/cnb-indian-thali.png',
    alt: 'AI-generated illustration of a complete brass Indian thali',
  },
  {
    name: 'Kadai Paneer',
    category: 'North Indian Curries',
    price: '₹289',
    note: 'Cottage cheese cooked with bell peppers, tomatoes, and crushed spices.',
    image: '/images/cnb-north-indian-curry.png',
    alt: 'AI-generated illustration of Kadai Paneer curry in a matte dark bowl',
  },
  {
    name: 'Chicken Biryani',
    category: 'Biryani & Pulao',
    price: '₹379',
    note: 'Spiced basmati rice layered with chicken, herbs, and caramelized onions.',
    image: '/images/cnb-biryani.png',
    alt: 'AI-generated illustration of chicken biryani in a copper handi',
  },
  {
    name: 'Chilli Chicken',
    category: 'Indo-Chinese Wok',
    price: '₹389',
    note: 'Wok-tossed Indo-Chinese classic paired with peppers and house sauces.',
    image: '/images/cnb-indo-chinese-food.png',
    alt: 'AI-generated illustration of Indo-Chinese dishes on dark wood',
  },
];

export const HomePage: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Cozy Nook Bistro, I would like to enquire about today’s menu and dining availability.'
  );

  return (
    <>
      <PageMeta
        title="Cozy Nook Bistro (CNB) — Contemporary Himalayan Bistro · New Shimla"
        description="Independent AMENTRA portfolio concept for Cozy Nook Bistro in BCS Market, New Shimla. Explore Indian curries, thalis, momos, Indo-Chinese dishes, and café beverages."
      />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-[#172923] text-[#F5F0E7]">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-12 lg:items-center">
          {/* Editorial Copy Column */}
          <div className="relative z-10 px-4 py-14 sm:px-6 sm:py-16 lg:col-span-6 lg:py-24 lg:pl-8 lg:pr-10">
            <p className="inline-flex items-center gap-2 border-l-2 border-[#B8734E] pl-3 font-sans text-xs font-semibold tracking-[0.22em] text-[#E9DFCE] uppercase">
              BCS Market · New Shimla
            </p>
            <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-[#F5F0E7] sm:text-5xl lg:text-[3.5rem]">
              Cozy Nook Bistro
            </h1>
            <p className="mt-4 max-w-xl font-serif text-xl italic text-[#E9DFCE]/90 sm:text-2xl">
              Indian classics, Himalayan comfort &amp; neighbourhood café warmth.
            </p>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#E9DFCE]/85">
              A welcoming dining spot near Mahila Police Station in BCS Market, bringing together North Indian curries, tandoori plates, momos, thukpa, and café coffees under one roof.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 rounded-sm bg-[#B8734E] px-6 py-3 text-sm font-medium tracking-wide text-white transition-colors hover:bg-[#9D5D3B]"
              >
                Explore Menu
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-sm border border-[#E9DFCE]/40 px-6 py-3 text-sm font-medium tracking-wide text-[#F5F0E7] transition-colors hover:border-[#F5F0E7] hover:bg-[#20372F]"
              >
                Contact &amp; Directions
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#E9DFCE]/15 pt-6 text-xs text-[#E9DFCE]/80">
              <span className="inline-flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-[#B8734E]" aria-hidden="true" />
                {BUSINESS.hours}
              </span>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 text-[#F5F0E7] transition-colors hover:text-[#B8734E]"
              >
                <Phone className="h-3.5 w-3.5 text-[#B8734E]" aria-hidden="true" />
                {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right-weighted Editorial Hero Photography */}
          <div className="relative lg:col-span-6 lg:h-full">
            <div className="relative aspect-video w-full lg:aspect-auto lg:h-full lg:min-h-[540px]">
              <img
                src="/images/cnb-hero-food-spread.png"
                alt="AI-generated editorial spread of North Indian curries, biryani, butter naan, tandoori starters, and mint cooler on a dark timber table"
                width={1344}
                height={756}
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover object-right"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#172923]/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#172923] lg:via-[#172923]/20 lg:to-transparent"
              />
            </div>
            <p className="bg-[#172923]/95 px-4 py-2 text-right text-[11px] text-[#E9DFCE]/75 lg:absolute lg:bottom-3 lg:right-4 lg:rounded-sm lg:bg-[#172923]/85 lg:px-3 lg:py-1">
              Illustrative AI-generated culinary visual · Independent portfolio demo
            </p>
          </div>
        </div>
      </section>

      {/* BRIEF POSITIONING STRIP */}
      <section className="border-b border-[#D8CCBA] bg-[#E9DFCE]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
          <div className="border-l-2 border-[#B8734E] pl-4">
            <p className="font-serif text-xl font-semibold text-[#20372F]">North Indian &amp; Thalis</p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#252522]/80">
              Everyday veg and non-veg thalis, comforting dals, paneer curries, tandoori starters, and biryanis.
            </p>
          </div>
          <div className="border-l-2 border-[#B8734E] pl-4">
            <p className="font-serif text-xl font-semibold text-[#20372F]">Indo-Chinese &amp; Momos</p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#252522]/80">
              Steamed and pan-fried momos, warm Himalayan thukpa bowls, fried rice, noodles, and wok starters.
            </p>
          </div>
          <div className="border-l-2 border-[#B8734E] pl-4">
            <p className="font-serif text-xl font-semibold text-[#20372F]">Café Bites &amp; Coffee</p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#252522]/80">
              All-day kathi rolls, burgers, breakfast plates, Continental dishes, desserts, and hot or iced coffees.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURED DISHES */}
      <section className="bg-[#F5F0E7] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Researched Highlights"
              title="From Everyday Thalis to Wok Favourites"
              description="A curated preview of dishes and sample prices documented in Cozy Nook Bistro’s online listings. Live availability and current rates are confirmed directly at the bistro."
            />
            <Link
              to="/menu"
              className="inline-flex shrink-0 items-center gap-2 self-start border-b border-[#20372F] pb-1 text-sm font-medium text-[#20372F] transition-colors hover:border-[#B8734E] hover:text-[#B8734E]"
            >
              Browse Full Menu Guide
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_HIGHLIGHTS.map((dish) => (
              <article
                key={dish.name}
                className="flex flex-col overflow-hidden rounded-sm border border-[#D8CCBA] bg-white"
              >
                <ImageFrame
                  src={dish.image}
                  alt={dish.alt}
                  aspect="4:3"
                  width={1152}
                  height={864}
                  className="[&>div]:rounded-none [&>div]:border-0"
                />
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#87917A] uppercase">
                      {dish.category}
                    </p>
                    <div className="mt-1.5 flex items-baseline justify-between gap-2">
                      <h3 className="font-serif text-xl font-semibold text-[#20372F]">{dish.name}</h3>
                      <span className="shrink-0 font-sans text-sm font-semibold text-[#B8734E]">
                        {dish.price}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#252522]/80">{dish.note}</p>
                  </div>
                  <p className="mt-4 border-t border-[#E9DFCE] pt-3 text-[11px] text-[#252522]/60">
                    Sample researched listing price · Subject to change
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FIVE CUISINE CATEGORIES */}
      <section className="border-y border-[#D8CCBA] bg-[#E9DFCE] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Menu Architecture"
            title="Five Kitchens of Comfort"
            description="Organised into five clear menu chapters so families, students, and local diners can jump directly to what they are craving."
          />

          <div className="mt-10 divide-y divide-[#D8CCBA] border-y border-[#D8CCBA] bg-[#F5F0E7]">
            {MENU_CATEGORIES.map((category, index) => (
              <Link
                key={category.id}
                to={`/menu?category=${category.id}`}
                className="group grid items-center gap-4 px-5 py-5 transition-colors hover:bg-white sm:grid-cols-12 sm:px-7"
              >
                <div className="flex items-center gap-4 sm:col-span-5">
                  <span className="font-serif text-lg font-medium text-[#B8734E]">
                    0{index + 1}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-[#20372F] transition-colors group-hover:text-[#B8734E]">
                    {category.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#252522]/80 sm:col-span-5">
                  {category.summary}
                </p>
                <div className="flex items-center justify-between gap-2 sm:col-span-2 sm:justify-end">
                  <span className="text-xs font-medium text-[#20372F]">
                    {category.indicativeRange}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 text-[#B8734E] transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* DINING & DELIVERY SERVICES (DEEP FOREST EDITORIAL BAND) */}
      <section className="bg-[#20372F] py-16 text-[#F5F0E7] sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <div className="lg:col-span-6">
            <ImageFrame
              src="/images/cnb-dining-ambience.png"
              alt="AI-generated lifestyle illustration of a bistro dining table with warm pendant lamps and shared Indian dishes"
              aspect="16:9"
              width={1344}
              height={756}
              className="[&>div]:border-[#87917A]/30"
              caption="Illustrative bistro dining concept · Not an actual photograph of Cozy Nook Bistro."
            />
          </div>

          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Ways to Enjoy CNB"
              title="Dine-In, Takeaway & Home Delivery"
              description="Whether stopping by BCS Market for a relaxed dinner, picking up rolls and coffee on the go, or checking local Swiggy delivery coverage."
              theme="dark"
            />

            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              <div className="rounded-sm border border-[#E9DFCE]/15 bg-[#172923] p-4">
                <Utensils className="h-5 w-5 text-[#B8734E]" aria-hidden="true" />
                <h3 className="mt-3 font-serif text-lg font-semibold text-[#F5F0E7]">Dine-In</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#E9DFCE]/75">
                  Casual seating for families, students, and everyday meals.
                </p>
              </div>
              <div className="rounded-sm border border-[#E9DFCE]/15 bg-[#172923] p-4">
                <ShoppingBag className="h-5 w-5 text-[#B8734E]" aria-hidden="true" />
                <h3 className="mt-3 font-serif text-lg font-semibold text-[#F5F0E7]">Takeaway</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#E9DFCE]/75">
                  Counter pickup from BCS Market; call ahead to check timing.
                </p>
              </div>
              <div className="rounded-sm border border-[#E9DFCE]/15 bg-[#172923] p-4">
                <Truck className="h-5 w-5 text-[#B8734E]" aria-hidden="true" />
                <h3 className="mt-3 font-serif text-lg font-semibold text-[#F5F0E7]">Delivery</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#E9DFCE]/75">
                  Listed on Swiggy for eligible South Shimla neighbourhoods.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-sm bg-[#B8734E] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#9D5D3B]"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/order-online"
                className="inline-flex items-center gap-2 rounded-sm border border-[#E9DFCE]/35 px-5 py-2.5 text-sm font-medium text-[#F5F0E7] transition-colors hover:bg-[#172923]"
              >
                Order Online Guide
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="bg-[#F5F0E7] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Visual Story"
              title="Inside the Concept Gallery"
              description="Warm Himalayan timber tones paired with richly styled culinary imagery."
            />
            <Link
              to="/gallery"
              className="inline-flex shrink-0 items-center gap-2 self-start border-b border-[#20372F] pb-1 text-sm font-medium text-[#20372F] transition-colors hover:border-[#B8734E] hover:text-[#B8734E]"
            >
              View All 12 Visuals
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ImageFrame
                src="/images/cnb-bistro-interior.png"
                alt="AI-generated illustration of a contemporary Himalayan bistro dining room with green walls and mountain view"
                aspect="16:9"
                width={1344}
                height={756}
                caption="Contemporary Himalayan bistro interior concept (AI-generated illustration)."
              />
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-2">
              <ImageFrame
                src="/images/cnb-momos.png"
                alt="AI-generated illustration of steamed and pan-fried momos with spicy chutney"
                aspect="4:3"
                width={1152}
                height={864}
                caption="Steamed & pan-fried momos (AI-generated)."
              />
              <ImageFrame
                src="/images/cnb-cafe-beverage.png"
                alt="AI-generated illustration of an iced coffee beverage with cream swirl"
                aspect="4:3"
                width={1152}
                height={864}
                caption="Café coffee styling (AI-generated)."
              />
            </div>
          </div>

          <DisclosureNotice
            className="mt-8"
            title="AI-Generated Visual Disclosure"
            body={BUSINESS.aiImageDisclosure}
          />
        </div>
      </section>

      {/* LOCATION & HOURS PREVIEW */}
      <section className="border-t border-[#D8CCBA] bg-[#E9DFCE] py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Visit or Call"
              title="Find Us in BCS Market, New Shimla"
              description="Open Monday through Sunday from 10:00 AM to 10:00 PM (listed hours subject to confirmation)."
            />
            <div className="mt-6 space-y-3 text-sm text-[#252522]">
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B8734E]" aria-hidden="true" />
                <span>{BUSINESS.address}</span>
              </p>
              <p className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-[#B8734E]" aria-hidden="true" />
                <span>{BUSINESS.hours}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-sm border border-[#D8CCBA] bg-[#F5F0E7] p-6 lg:col-span-5">
            <p className="font-serif text-2xl font-semibold text-[#20372F]">Direct Enquiries</p>
            <p className="text-sm text-[#252522]/80">
              Speak with the bistro directly for today’s specials, table availability, or takeaway readiness.
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#20372F] px-4 py-2.5 text-sm font-medium text-[#F5F0E7] transition-colors hover:bg-[#172923]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Now
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm border border-[#20372F] px-4 py-2.5 text-sm font-medium text-[#20372F] transition-colors hover:bg-[#20372F] hover:text-[#F5F0E7]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
            <Link
              to="/contact"
              className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#B8734E] hover:underline"
            >
              View map &amp; full contact details
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
