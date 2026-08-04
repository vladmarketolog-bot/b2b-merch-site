import React from 'react';
import { ShoppingBag, ArrowUpRight } from 'lucide-react';
import { PAGES_DATA, type PageCategory } from '../data/pagesData';

interface CrossSellSectionProps {
  currentCategory: PageCategory;
  onNavigate: (path: string) => void;
}

export const CrossSellSection: React.FC<CrossSellSectionProps> = ({ currentCategory, onNavigate }) => {
  // Get 3 categories other than the current active one
  const recommendations = Object.values(PAGES_DATA)
    .filter(c => c.slug !== '/' && c.slug !== currentCategory.slug && c.basePrice > 0)
    .slice(0, 3);

  return (
    <section className="py-12 bg-[#0b0f17] border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase tracking-wider mb-1">
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Комплектация мерча</span>
            </div>
            <h3 className="text-xl font-bold text-white">Что чаще всего заказывают вместе с «{currentCategory.shortTitle}»?</h3>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {recommendations.map((item) => (
            <button
              key={item.slug}
              onClick={() => onNavigate(item.slug)}
              className="glass-panel p-5 rounded-xl border border-gray-800 text-left flex items-center justify-between hover:border-orange-500/40 transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg overflow-hidden border border-gray-700 flex-shrink-0">
                  <img src={item.heroImage} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <div className="font-bold text-sm text-white group-hover:text-orange-400 transition-colors">{item.title}</div>
                  <div className="text-xs text-gray-400">от {item.basePrice} ₽ / шт</div>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
