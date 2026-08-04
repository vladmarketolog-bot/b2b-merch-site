import React from 'react';
import type { PageCategory } from '../data/pagesData';
import { Layers, Scissors, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

interface ProductSpecsSectionProps {
  pageData: PageCategory;
  onOpenSuitcaseModal: () => void;
}

export const ProductSpecsSection: React.FC<ProductSpecsSectionProps> = ({ pageData, onOpenSuitcaseModal }) => {
  if (pageData.slug === '/') return null; // Don't show redundant product block on root homepage

  return (
    <section className="py-12 bg-[#0d1117] border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        {/* Category Header */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-gray-800 bg-gradient-to-r from-gray-900 via-[#161b22] to-gray-900">
          <div className="grid md:grid-cols-12 gap-8 items-center">
            {/* Image */}
            <div className="md:col-span-5 relative rounded-xl overflow-hidden border border-gray-700 shadow-xl h-64">
              <img
                src={pageData.heroImage}
                alt={pageData.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 bg-orange-500 text-white font-bold text-xs px-3 py-1 rounded-full shadow">
                {pageData.badge}
              </div>
            </div>

            {/* Content Details */}
            <div className="md:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-wider">
                <Layers className="w-3.5 h-3.5" />
                <span>Спецификация категории: {pageData.title}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-white">{pageData.h1Title}</h2>

              <p className="text-sm text-gray-300 leading-relaxed">{pageData.description}</p>

              {/* Specs Grid */}
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-[#0b0f17] p-3.5 rounded-xl border border-gray-800">
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Scissors className="w-3.5 h-3.5 text-orange-400" />
                    <span>Виды полотен и плотность:</span>
                  </div>
                  <ul className="text-xs text-white space-y-1">
                    {pageData.fabricTypes.map((f, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#0b0f17] p-3.5 rounded-xl border border-gray-800">
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Способы брендирования:</span>
                  </div>
                  <ul className="text-xs text-white space-y-1">
                    {pageData.printTechniques.map((p, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3 h-3 text-orange-400 flex-shrink-0" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Unique Features Bullet Points */}
              <div className="pt-2">
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Особенности пошива этой категории:</div>
                <div className="flex flex-wrap gap-2">
                  {pageData.features.map((feat, idx) => (
                    <span key={idx} className="bg-gray-800/80 border border-gray-700 text-gray-200 text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{feat}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="pt-4 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={onOpenSuitcaseModal}
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-lg cursor-pointer"
                >
                  <span>Заказать образцы категории «{pageData.shortTitle}»</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
