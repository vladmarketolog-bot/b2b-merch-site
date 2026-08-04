import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Star } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Какой минимальный срок изготовления корпоративного мерча?',
      a: 'Стандартный срок пошива — от 5 до 14 рабочих дней в зависимости от объема партии. Для срочных заказов под мероприятия действует экспресс-линия «Срочный пошив за 5 дней».'
    },
    {
      q: 'Как работает услуга «Чемодан с образцами»?',
      a: 'Наш курьер-эксперт привозит в ваш офис тестовые комплекты одежды всех размеров (XS-3XL), веер образцов тканей Pantone и примеры нанесения брендинга (вышивка, шелкография). Выезд полностью бесплатный.'
    },
    {
      q: 'Предоставляете ли вы гарантии по срокам по договору?',
      a: 'Да! В официальном договоре жестко прописана дата поставки. В случае задержки даже на 1 рабочий день мы выплачиваем штраф -1% от суммы заказа за каждый день просрочки.'
    },
    {
      q: 'Можете ли вы изготовить образец до запуска всей партии?',
      a: 'Обязательно! Перед стартом массового производства мы отшиваем физический образец с вашим логотипом. Вы лично утверждаете ткань, крой и качество нанесения.'
    },
    {
      q: 'Работаете ли вы по 44-ФЗ и 223-ФЗ для госзакупок?',
      a: 'Да, ООО «БЭНЧ ТЕКСТИЛЬ» является аккредитованным поставщиком. Работаем через ЭДО (СБИС/Диадок), казначейское сопровождение и по факту приемки товара.'
    }
  ];

  // Schema.org FAQPage + AggregateRating JSON-LD
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a
      }
    }))
  };

  const ratingSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Пошив корпоративной одежды БЭНЧ B2B',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      reviewCount: '520',
      bestRating: '5',
      worstRating: '1'
    }
  };

  return (
    <section className="py-16 bg-[#0d1117] border-b border-gray-800 relative">
      {/* Microdata Scripts Injection */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ratingSchema) }} />

      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Часто задаваемые вопросы (FAQPage)</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-white">
            Ответы на ключевые вопросы B2B-заказчиков
          </h2>

          {/* Rating stars snippet preview */}
          <div className="flex items-center justify-center gap-2 text-xs text-gray-300">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400" />
              ))}
            </div>
            <span className="font-bold text-white">5.0 / 5.0</span>
            <span className="text-gray-400">(на основе 520+ отзывов Яндекса)</span>
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="glass-panel rounded-xl border border-gray-800 overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex justify-between items-center gap-4 hover:bg-gray-800/40 transition-colors cursor-pointer"
                >
                  <span className="font-bold text-sm sm:text-base text-white">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-orange-400 flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-300 border-t border-gray-800/60 leading-relaxed animate-in fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
