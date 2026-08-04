import React, { useState } from 'react';
import { PAGES_DATA } from '../data/pagesData';
import { ArrowUpRight, Grid, Search } from 'lucide-react';

interface CategoryNavProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const CategoryNav: React.FC<CategoryNavProps> = ({ currentPath, onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const categories = Object.values(PAGES_DATA);

  const filteredCategories = categories.filter(c =>
    c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.shortTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="py-14 bg-[#0d1117] border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Grid className="w-3.5 h-3.5" />
              <span>Популярные категории одежды</span>
            </div>
            <h3 className="text-2xl font-black text-white">Каталог корпоративной одежды и мерча</h3>
          </div>

          {/* Instant UX Search Filter */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Быстрый поиск одежды..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#161b22] border border-gray-700 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-gray-500 focus:border-orange-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Flat Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {filteredCategories.map((cat) => {
            const isActive = currentPath === cat.slug;
            return (
              <button
                key={cat.slug}
                onClick={() => onNavigate(cat.slug)}
                className={`p-4 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer group ${
                  isActive
                    ? 'bg-orange-500/20 border-orange-500 text-white ring-1 ring-orange-500/50'
                    : 'bg-[#161b22] border-gray-800 text-gray-300 hover:bg-gray-800 hover:border-gray-600'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-gray-400 group-hover:text-orange-400 transition-colors">
                      {cat.shortTitle}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-gray-500 group-hover:text-white transition-colors" />
                  </div>
                  <div className="text-sm font-bold text-white line-clamp-1">{cat.title}</div>
                </div>

                <div className="mt-3 pt-2 border-t border-gray-800/60 flex items-center justify-between text-[10px]">
                  <span className="text-gray-400">от {cat.basePrice > 0 ? `${cat.basePrice} ₽` : 'заявки'}</span>
                  <span className="text-emerald-400 font-semibold">{cat.deliveryDays} дн.</span>
                </div>
              </button>
            );
          })}
        </div>

        {filteredCategories.length === 0 && (
          <div className="text-center py-8 text-xs text-gray-500">
            Ничего не найдено по запросу "{searchTerm}". Попробуйте ввести "худи" или "футболки".
          </div>
        )}
      </div>
    </section>
  );
};
