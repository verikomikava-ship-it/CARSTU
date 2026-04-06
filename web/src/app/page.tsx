'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { ProductCard } from '@/components/product/ProductCard';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { useLanguageStore } from '@/stores/language-store';
import { getFeaturedProducts, getNewProducts } from '@/services/product-service';
import { Product } from '@/types/product';
import { CATEGORIES } from '@/constants/categories';

export default function HomePage() {
  const { t } = useTranslation();
  const { language } = useLanguageStore();
  const [featured, setFeatured] = useState<Product[]>([]);
  const [newProducts, setNewProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Hover menu state
  const [hoveredCat, setHoveredCat] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = (catId: string) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setHoveredCat(catId);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => setHoveredCat(null), 150);
  };

  const handleFlyoutEnter = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
  };

  useEffect(() => {
    async function loadData() {
      try {
        const [feat, news] = await Promise.all([
          getFeaturedProducts(10),
          getNewProducts(10),
        ]);
        setFeatured(feat);
        setNewProducts(news);
      } catch (e) {
        console.error('Failed to load home data:', e);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Top: Category Menu + Hero Banner */}
      <div className="flex gap-4 mb-8">
        {/* Category Side Menu with Hover Flyout */}
        <div
          ref={menuRef}
          className="hidden md:flex flex-col w-[240px] flex-shrink-0 bg-card border border-border rounded-2xl overflow-visible relative"
          onMouseLeave={handleMouseLeave}
        >
          <div className="px-4 py-3 border-b border-border">
            <h3 className="text-[13px] font-bold text-text-primary uppercase tracking-wide">
              {t('home.categories')}
            </h3>
          </div>
          <nav className="flex-1 py-1">
            {CATEGORIES.map((cat) => {
              const name = language === 'ka' ? cat.nameKa : cat.nameEn;
              const isHovered = hoveredCat === cat.id;

              return (
                <div key={cat.id}>
                  <Link
                    href={`/category/${cat.slug}`}
                    onMouseEnter={() => handleMouseEnter(cat.id)}
                    className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] transition-all
                      ${isHovered
                        ? 'text-text-primary bg-blue/5 font-medium'
                        : 'text-text-secondary hover:text-text-primary hover:bg-blue/5'
                      }`}
                  >
                    <span className="text-base">{cat.emoji}</span>
                    <span className="flex-1 truncate text-left">{name}</span>
                    {cat.subcategories.length > 0 && (
                      <ChevronRight className="w-3.5 h-3.5 text-text-muted" />
                    )}
                  </Link>
                </div>
              );
            })}
          </nav>
          <Link
            href="/catalog"
            className="flex items-center justify-center gap-1.5 px-4 py-2.5 border-t border-border
              text-[12px] font-semibold text-blue hover:bg-blue/5 transition-all rounded-b-2xl"
          >
            {language === 'ka' ? 'სრული კატალოგი' : 'Full Catalog'}
            <ArrowRight className="w-3 h-3" />
          </Link>

          {/* Flyout subcategory panel */}
          {hoveredCat && (() => {
            const cat = CATEGORIES.find((c) => c.id === hoveredCat);
            if (!cat || cat.subcategories.length === 0) return null;
            return (
              <div
                className="absolute left-full top-0 ml-1 w-[240px] bg-card border border-border rounded-2xl shadow-card-hover z-50 py-2"
                onMouseEnter={handleFlyoutEnter}
                onMouseLeave={handleMouseLeave}
              >
                <div className="px-4 py-2 border-b border-border mb-1">
                  <h4 className="text-[13px] font-bold text-text-primary">
                    {language === 'ka' ? cat.nameKa : cat.nameEn}
                  </h4>
                </div>
                {cat.subcategories.map((sub) => (
                  <Link
                    key={sub.slug}
                    href={`/category/${cat.slug}?sub=${sub.slug}`}
                    className="flex items-center gap-2 px-4 py-2.5 text-[13px] text-text-secondary
                      hover:text-text-primary hover:bg-blue/5 transition-all"
                  >
                    <span>{language === 'ka' ? sub.nameKa : sub.nameEn}</span>
                  </Link>
                ))}
                <Link
                  href={`/category/${cat.slug}`}
                  className="flex items-center justify-center gap-1 px-4 py-2 mt-1 text-[11px] font-semibold text-blue
                    hover:bg-blue/5 transition-all border-t border-border"
                >
                  {t('common.viewAll')}
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            );
          })()}
        </div>

        {/* Hero Banner (compact) */}
        <div className="flex-1 rounded-2xl overflow-hidden">
          <div className="gradient-primary px-6 sm:px-8 py-8 sm:py-10 h-full relative flex flex-col justify-center">
            <div className="absolute inset-0 bg-black/5" />
            <div className="relative">
              <h1 className="text-xl sm:text-2xl font-bold text-white mb-1.5">
                {language === 'ka' ? 'მანქანის აქსესუარები' : 'Car Accessories'}
              </h1>
              <p className="text-white/75 text-[13px] mb-5">
                {language === 'ka'
                  ? 'საუკეთესო ხარისხი • დაბალი ფასები • სწრაფი მიწოდება'
                  : 'Best Quality • Low Prices • Fast Delivery'}
              </p>
              <Link
                href="/catalog"
                className="inline-flex items-center gap-2 bg-white/95 text-slate-800 font-semibold px-5 py-2.5 rounded-xl
                  text-[13px] hover:bg-white transition-all shadow-card"
              >
                {language === 'ka' ? 'იხილეთ კატალოგი' : 'View Catalog'}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Categories (horizontal scroll) */}
      <div className="md:hidden mb-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[15px] font-bold text-text-primary">{t('home.categories')}</h2>
          <Link href="/catalog" className="text-[12px] text-blue font-medium">
            {language === 'ka' ? 'ყველა' : 'All'}
          </Link>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {CATEGORIES.map((cat) => {
            const name = language === 'ka' ? cat.nameKa : cat.nameEn;
            return (
              <Link
                key={cat.id}
                href={`/category/${cat.slug}`}
                className="flex items-center gap-2 px-3 py-2 bg-card border border-border rounded-xl
                  text-[12px] font-medium text-text-secondary hover:text-text-primary
                  hover:border-blue/20 transition-all whitespace-nowrap flex-shrink-0"
              >
                <span className="text-sm">{cat.emoji}</span>
                {name}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Featured Products */}
      {featured.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-text-primary">{t('home.featured')}</h2>
          </div>
          {/* Mobile: horizontal scroll */}
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide md:hidden">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} compact />
            ))}
          </div>
          {/* Desktop: grid */}
          <div className="hidden md:grid md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}

      {/* New Arrivals */}
      {newProducts.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-text-primary">{t('home.newArrivals')}</h2>
          </div>
          {/* Mobile: horizontal scroll */}
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide md:hidden">
            {newProducts.map((product) => (
              <ProductCard key={product.id} product={product} compact />
            ))}
          </div>
          {/* Desktop: grid */}
          <div className="hidden md:grid md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {newProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
