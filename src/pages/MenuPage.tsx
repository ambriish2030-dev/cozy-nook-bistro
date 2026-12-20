import React, { useMemo, useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, X, ArrowRight, Phone } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { ImageFrame } from '../components/ImageFrame';
import { DisclosureNotice } from '../components/DisclosureNotice';
import { BUSINESS } from '../data/business';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type DietaryTag,
  type MenuCategoryId,
  type MenuItem,
} from '../data/menu';

type DietaryFilter = 'All' | 'Veg' | 'Non-Veg' | 'Café & Sweets';

const DIETARY_BADGE_STYLES: Record<DietaryTag, string> = {
  Veg: 'border-[#20372F]/30 bg-[#20372F]/10 text-[#20372F]',
  'Non-Veg': 'border-[#B8734E]/40 bg-[#B8734E]/15 text-[#9D5D3B]',
  'Veg / Non-Veg': 'border-[#87917A]/40 bg-[#E9DFCE] text-[#252522]',
  Beverage: 'border-[#87917A]/40 bg-[#E9DFCE] text-[#20372F]',
  Dessert: 'border-[#B8734E]/35 bg-[#E9DFCE] text-[#9D5D3B]',
};

export const MenuPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') as MenuCategoryId | null;

  const validCategoryIds = useMemo(
    () => new Set<string>(MENU_CATEGORIES.map((c) => c.id)),
    []
  );

  const [selectedCategory, setSelectedCategory] = useState<MenuCategoryId | 'all'>(
    initialCat && validCategoryIds.has(initialCat) ? initialCat : 'all'
  );
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('All');
  const [query, setQuery] = useState('');

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && validCategoryIds.has(paramCat)) {
      setSelectedCategory(paramCat as MenuCategoryId);
    } else if (!paramCat) {
      setSelectedCategory('all');
    }
  }, [searchParams, validCategoryIds]);

  const handleCategoryChange = (next: MenuCategoryId | 'all') => {
    setSelectedCategory(next);
    if (next === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: next });
    }
  };

  const matchesDietary = (item: MenuItem): boolean => {
    if (dietaryFilter === 'All') return true;
    if (dietaryFilter === 'Veg') {
      return item.dietary === 'Veg' || item.dietary === 'Veg / Non-Veg';
    }
    if (dietaryFilter === 'Non-Veg') {
      return item.dietary === 'Non-Veg' || item.dietary === 'Veg / Non-Veg';
    }
    return item.dietary === 'Beverage' || item.dietary === 'Dessert';
  };

  const normalizedQuery = query.trim().toLowerCase();

  const visibleCategories = useMemo(() => {
    return MENU_CATEGORIES.filter(
      (cat) => selectedCategory === 'all' || cat.id === selectedCategory
    )
      .map((cat) => {
        const items = MENU_ITEMS.filter((item) => {
          if (item.categoryId !== cat.id) return false;
          if (!matchesDietary(item)) return false;
          if (!normalizedQuery) return true;
          return (
            item.name.toLowerCase().includes(normalizedQuery) ||
            item.description.toLowerCase().includes(normalizedQuery) ||
            item.subGroup.toLowerCase().includes(normalizedQuery)
          );
        });
        return { category: cat, items };
      })
      .filter((group) => group.items.length > 0);
  }, [selectedCategory, dietaryFilter, normalizedQuery]);

  return (
    <>
      <PageMeta
        title="Menu Guide — Cozy Nook Bistro (CNB) · New Shimla"
        description="Browse Cozy Nook Bistro's five researched menu categories: Thalis & Combos, North Indian & Tandoori, Indo-Chinese & Momos, Breakfast & Café Bites, and Continental & Beverages."
      />

      {/* Header Band */}
      <section className="border-b border-[#D8CCBA] bg-[#E9DFCE] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="Menu Discovery"
            title="Five Categories, Everyday Variety"
            description="Showing researched menu categories, indicative price ranges, and documented sample dish prices. Full ~150-item restaurant listings and live rates require confirmation with Cozy Nook Bistro."
          />

          <DisclosureNotice
            className="mt-8"
            title="Menu & Pricing Accuracy Notice"
            body="Only documented prices from supplied delivery-listing research are displayed individually. Dishes marked ‘Confirm at bistro’ do not have verified prices in the research dataset. Items, portions, and rates may change."
          />
        </div>
      </section>

      {/* Filter Toolbar */}
      <section className="border-b border-[#D8CCBA] bg-[#F5F0E7] py-6">
        <div className="mx-auto max-w-7xl space-y-4 px-4 sm:px-6 lg:px-8">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Menu Categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => handleCategoryChange('all')}
              className={`rounded-sm px-3.5 py-2 text-xs font-medium tracking-wide transition-colors sm:text-sm ${
                selectedCategory === 'all'
                  ? 'bg-[#20372F] text-[#F5F0E7]'
                  : 'border border-[#D8CCBA] bg-white text-[#252522] hover:bg-[#E9DFCE]'
              }`}
            >
              All Categories
            </button>
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`rounded-sm px-3.5 py-2 text-xs font-medium tracking-wide transition-colors sm:text-sm ${
                  selectedCategory === cat.id
                    ? 'bg-[#20372F] text-[#F5F0E7]'
                    : 'border border-[#D8CCBA] bg-white text-[#252522] hover:bg-[#E9DFCE]'
                }`}
              >
                {cat.shortTitle}
              </button>
            ))}
          </div>

          {/* Dietary + Search Row */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-semibold tracking-wider text-[#87917A] uppercase">
                Preference:
              </span>
              {(['All', 'Veg', 'Non-Veg', 'Café & Sweets'] as DietaryFilter[]).map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setDietaryFilter(filter)}
                  className={`rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                    dietaryFilter === filter
                      ? 'bg-[#B8734E] text-white'
                      : 'border border-[#D8CCBA] bg-[#E9DFCE]/60 text-[#252522] hover:bg-[#E9DFCE]'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:max-w-xs">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#87917A]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dishes (e.g. biryani, momos)..."
                aria-label="Search menu dishes"
                className="w-full rounded-sm border border-[#D8CCBA] bg-white py-2 pl-9 pr-9 text-sm text-[#252522] placeholder:text-[#252522]/50"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#252522]/60 hover:text-[#20372F]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Menu Category Sections */}
      <section className="bg-[#F5F0E7] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {visibleCategories.length === 0 ? (
            <div className="rounded-sm border border-[#D8CCBA] bg-white p-10 text-center">
              <p className="font-serif text-2xl font-semibold text-[#20372F]">
                No matching menu entries found
              </p>
              <p className="mt-2 text-sm text-[#252522]/75">
                Try clearing your search or switching back to all categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  handleCategoryChange('all');
                  setDietaryFilter('All');
                  setQuery('');
                }}
                className="mt-5 rounded-sm bg-[#20372F] px-5 py-2 text-sm font-medium text-[#F5F0E7] hover:bg-[#172923]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            visibleCategories.map(({ category, items }) => {
              // Group items cleanly by subGroup within the category
              const subGroups = category.subGroupList
                .map((subName) => ({
                  subName,
                  subItems: items.filter((item) => item.subGroup === subName),
                }))
                .filter((g) => g.subItems.length > 0);

              return (
                <article
                  key={category.id}
                  id={category.id}
                  className="scroll-mt-28 rounded-sm border border-[#D8CCBA] bg-white p-6 sm:p-8"
                >
                  <div className="grid items-center gap-8 border-b border-[#E9DFCE] pb-8 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                      <ImageFrame
                        src={category.image}
                        alt={category.imageAlt}
                        aspect="4:3"
                        width={1152}
                        height={864}
                      />
                    </div>
                    <div className="lg:col-span-7">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-sans text-xs font-semibold tracking-[0.2em] text-[#B8734E] uppercase">
                          Indicative Category Range: {category.indicativeRange}
                        </span>
                      </div>
                      <h2 className="mt-2 font-serif text-3xl font-semibold text-[#20372F] sm:text-4xl">
                        {category.title}
                      </h2>
                      <p className="mt-3 text-base leading-relaxed text-[#252522]/85">
                        {category.summary}
                      </p>
                      {category.rangeNote && (
                        <p className="mt-2 text-xs text-[#252522]/65">{category.rangeNote}</p>
                      )}
                    </div>
                  </div>

                  {/* Sub-group Ledger */}
                  <div className="mt-8 space-y-8">
                    {subGroups.map(({ subName, subItems }) => (
                      <div key={subName}>
                        <h3 className="border-b border-[#D8CCBA] pb-2 font-sans text-xs font-semibold tracking-[0.2em] text-[#87917A] uppercase">
                          {subName}
                        </h3>
                        <div className="mt-4 grid gap-x-10 gap-y-5 md:grid-cols-2">
                          {subItems.map((item) => (
                            <div
                              key={item.id}
                              className="flex flex-col justify-between border-b border-[#E9DFCE]/80 pb-4 last:border-b-0 md:last:border-b"
                            >
                              <div className="flex items-start justify-between gap-4">
                                <div>
                                  <div className="flex flex-wrap items-center gap-2">
                                    <h4 className="font-serif text-xl font-semibold text-[#20372F]">
                                      {item.name}
                                    </h4>
                                    <span
                                      className={`rounded-sm border px-2 py-0.5 text-[10px] font-medium tracking-wide uppercase ${
                                        DIETARY_BADGE_STYLES[item.dietary]
                                      }`}
                                    >
                                      {item.dietary}
                                    </span>
                                  </div>
                                  <p className="mt-1.5 text-sm leading-relaxed text-[#252522]/80">
                                    {item.description}
                                  </p>
                                </div>
                                <div className="shrink-0 text-right">
                                  {item.price !== null ? (
                                    <span className="font-sans text-base font-semibold text-[#20372F]">
                                      ₹{item.price}
                                    </span>
                                  ) : (
                                    <span className="inline-block rounded-sm bg-[#E9DFCE] px-2.5 py-1 text-[11px] font-medium text-[#252522]/80">
                                      Confirm at bistro
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* Bottom CTA */}
        <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-sm bg-[#20372F] p-8 text-[#F5F0E7] md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="font-serif text-2xl font-semibold sm:text-3xl">
                Ready to Order or Confirm Today’s Availability?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#E9DFCE]/85">
                Check the external Swiggy listing or call Cozy Nook Bistro directly for the full ~150-item menu and latest pricing.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/order-online"
                className="inline-flex items-center gap-2 rounded-sm bg-[#B8734E] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#9D5D3B]"
              >
                Order Online
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 rounded-sm border border-[#E9DFCE]/35 px-5 py-2.5 text-sm font-medium text-[#F5F0E7] transition-colors hover:bg-[#172923]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
