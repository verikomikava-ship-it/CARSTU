'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { ChevronRight, ChevronDown, Loader2 } from 'lucide-react';
import { ProductCard } from '@/components/product/ProductCard';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { useLanguageStore } from '@/stores/language-store';
import { getCategories, getSubcategories } from '@/services/category-service';
import { getProducts } from '@/services/product-service';
import { Category } from '@/types/category';
import { Product } from '@/types/product';

const EMOJI_MAP: Record<string, string> = {
  'tech-gadgets': '📱', 'cleaning-care': '🧹', 'organization': '📦',
  'comfort': '😌', 'interior-style': '✨', 'safety-emergency': '🛠️',
  'daily-essentials': '🧰', 'car-seat': '💺', 'car-side': '🎨',
  'tire': '🛞', 'chip': '📱', 'lightbulb-on': '💡', 'engine': '🔧',
  'air-filter': '🪟', 'oil': '🛢️', 'shield-car': '🛡️',
  'speaker': '🎵', 'spray-bottle': '🧼', 'truck-trailer': '📦',
};

export default function CatalogPage() {
  const { t } = useTranslation();
  const { language } = useLanguageStore();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  // Selected category
  const [selectedCat, setSelectedCat] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [productsLoading, setProductsLoading] = useState(false);
  const [allProducts, setAllProducts] = useState<Product[]>([]);

  useEffect(() => {
    async function load() {
      try {
        const [cats, all] = await Promise.all([
          getCategories(),
          getProducts({ limit: 30 }),
        ]);
        setCategories(cats);
        setAllProducts(all);
        setProducts(all);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const selectCategory = useCallback(async (catId: string | null) => {
    if (catId === selectedCat) {
      // Deselect - show all
      setSelectedCat(null);
      setProducts(allProducts);
      return;
    }
    setSelectedCat(catId);
    setProductsLoading(true);
    try {
      if (!catId) {
        setProducts(allProducts);
      } else {
        // Get subcategories for this parent, then fetch products from all
        const subs = await getSubcategories(catId);
        const allIds = [catId, ...subs.map((s) => s.id)];
        const data = await getProducts({ categoryIds: allIds, limit: 30 });
        setProducts(data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setProductsLoading(false);
    }
  }, [selectedCat, allProducts]);

  if (loading) return <LoadingSpinner />;

  const selectedName = selectedCat
    ? (() => {
        const cat = categories.find(c => c.id === selectedCat);
        return cat ? (language === 'ka' ? cat.name_ka : cat.name_en) : '';
      })()
    : (language === 'ka' ? 'ყველა პროდუქტი' : 'All Products');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <h1 className="text-2xl font-bold text-text-primary mb-6">{t('tabs.catalog')}</h1>

      <div className="flex gap-6">
        {/* Left: Category Sidebar */}
        <div className="hidden md:block w-[220px] flex-shrink-0">
          <div className="bg-card border border-border rounded-2xl overflow-hidden sticky top-20">
            <div className="px-4 py-3 border-b border-border">
              <h3 className="text-[13px] font-bold text-text-primary uppercase tracking-wide">
                {t('home.categories')}
              </h3>
            </div>
            <nav className="py-1">
              {/* All products */}
              <button
                onClick={() => selectCategory(null)}
                className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] transition-all
                  ${selectedCat === null
                    ? 'text-blue bg-blue/5 font-medium'
                    : 'text-text-secondary hover:text-text-primary hover:bg-blue/5'
                  }`}
              >
                <span className="text-base">🏪</span>
                <span className="flex-1 text-left truncate">
                  {language === 'ka' ? 'ყველა' : 'All'}
                </span>
              </button>

              {categories.map((cat) => {
                const name = language === 'ka' ? cat.name_ka : cat.name_en;
                const emoji = EMOJI_MAP[cat.slug || cat.icon || ''] || '🚗';
                const isSelected = selectedCat === cat.id;

                return (
                  <button
                    key={cat.id}
                    onClick={() => selectCategory(cat.id)}
                    className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] transition-all
                      ${isSelected
                        ? 'text-blue bg-blue/5 font-medium'
                        : 'text-text-secondary hover:text-text-primary hover:bg-blue/5'
                      }`}
                  >
                    <span className="text-base">{emoji}</span>
                    <span className="flex-1 text-left truncate">{name}</span>
                    {isSelected
                      ? <ChevronDown className="w-3.5 h-3.5 text-blue" />
                      : <ChevronRight className="w-3.5 h-3.5 text-text-muted opacity-0 group-hover:opacity-100" />
                    }
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Mobile: Category chips */}
        <div className="md:hidden absolute left-0 right-0 -mt-2 mb-4 px-4">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            <button
              onClick={() => selectCategory(null)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-[12px] font-medium
                whitespace-nowrap flex-shrink-0 transition-all border
                ${selectedCat === null
                  ? 'bg-blue/10 border-blue/20 text-blue'
                  : 'bg-card border-border text-text-secondary'
                }`}
            >
              🏪 {language === 'ka' ? 'ყველა' : 'All'}
            </button>
            {categories.map((cat) => {
              const name = language === 'ka' ? cat.name_ka : cat.name_en;
              const emoji = EMOJI_MAP[cat.slug || cat.icon || ''] || '🚗';
              return (
                <button
                  key={cat.id}
                  onClick={() => selectCategory(cat.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-[12px] font-medium
                    whitespace-nowrap flex-shrink-0 transition-all border
                    ${selectedCat === cat.id
                      ? 'bg-blue/10 border-blue/20 text-blue'
                      : 'bg-card border-border text-text-secondary'
                    }`}
                >
                  <span className="text-sm">{emoji}</span>
                  {name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Products */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[15px] font-semibold text-text-primary">{selectedName}</h2>
            <span className="text-[12px] text-text-muted">{products.length} {language === 'ka' ? 'ნივთი' : 'items'}</span>
          </div>

          {productsLoading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-6 h-6 text-blue animate-spin" />
            </div>
          ) : products.length === 0 ? (
            <p className="text-center text-text-muted py-20">{t('common.noResults')}</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
