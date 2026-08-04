import React from 'react';
import { MapPin, ShieldCheck } from 'lucide-react';
import type { PageCategory } from '../data/pagesData';
import { PAGES_DATA } from '../data/pagesData';

interface FooterProps {
  pageData: PageCategory;
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ pageData, onNavigate }) => {
  // Schema.org Organization + Product microdata
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'БЭНЧ Корпоративная Одежда',
    url: 'https://benchmerch.com',
    logo: 'https://benchmerch.com/favicon.svg',
    description: pageData.metaDescription,
    telephone: '+7-495-120-88-95',
    address: [
      {
        '@type': 'PostalAddress',
        streetAddress: 'ул. Складская, д. 6',
        addressLocality: 'Москва',
        addressCountry: 'RU'
      },
      {
        '@type': 'PostalAddress',
        streetAddress: 'ул. Сары Садыковой, д. 59',
        addressLocality: 'Казань',
        addressCountry: 'RU'
      }
    ],
    sameAs: ['https://t.me/benchmerch', 'https://wa.me/79276779838']
  };

  return (
    <footer className="bg-[#0b0f17] text-gray-400 text-xs border-t border-gray-800 pt-12 pb-8">
      {/* Schema.org Script */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="max-w-7xl mx-auto px-4 space-y-10">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Col 1: Brand & Creds */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('/')}>
              <div className="w-8 h-8 rounded-lg bg-orange-500 font-extrabold text-white flex items-center justify-center">
                ББ
              </div>
              <span className="text-lg font-black text-white">БЭНЧ B2B</span>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed">
              Производственная компания полного цикла. Пошив корпоративной одежды, нанесение логотипов и экспресс-сервис «Чемодан с образцами».
            </p>

            <div className="p-3 bg-gray-900 rounded-xl border border-gray-800 space-y-1 text-[11px]">
              <div className="text-white font-bold">ООО «БЭНЧ ТЕКСТИЛЬ»</div>
              <div>ИНН: 1655489012 / ОГРН: 1221600078910</div>
              <div className="text-emerald-400 flex items-center gap-1 pt-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Аккредитованный поставщик 44/223-ФЗ</span>
              </div>
            </div>
          </div>

          {/* Col 2: Monopages */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Моно-страницы каталога</h4>
            <ul className="space-y-2">
              {['/futbolki-optom/', '/hudi-optom/', '/svitshoty-optom/', '/longslivy-optom/', '/zhiletki-optom/', '/kepki-optom/'].map((path) => (
                <li key={path}>
                  <button
                    onClick={() => onNavigate(path)}
                    className="hover:text-orange-400 transition-colors text-left cursor-pointer"
                  >
                    {PAGES_DATA[path]?.title || path}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services & Trust */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Сервис и Инструменты</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigate('/vyezdnaya-primerka/')} className="hover:text-orange-400 transition-colors text-left flex items-center gap-1 text-orange-300 font-semibold cursor-pointer">
                  <span>⚡ Чемодан образцов (За 2 часа)</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/srochnyj-poshiv/')} className="hover:text-orange-400 transition-colors text-left cursor-pointer">
                  Срочный пошив за 5 дней
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/goszakupki-torgi/')} className="hover:text-orange-400 transition-colors text-left cursor-pointer">
                  Госзакупки 44-ФЗ / 223-ФЗ
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/kejsy/')} className="hover:text-orange-400 transition-colors text-left cursor-pointer">
                  Портфолио 500+ кейсов
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/o-kompanii/')} className="hover:text-orange-400 transition-colors text-left cursor-pointer">
                  Экскурсия в производственный цех
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contacts & Factory Addresses */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Контакты цехов</h4>
            
            <div className="flex items-start gap-2 text-xs">
              <MapPin className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block">Москва:</strong>
                <span>ул. Складская, д. 6 (Цех №1)</span>
              </div>
            </div>

            <div className="flex items-start gap-2 text-xs">
              <MapPin className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-white block">Казань:</strong>
                <span>ул. Сары Садыковой, д. 59 (Цех №2)</span>
              </div>
            </div>

            <div className="pt-2 space-y-1">
              <a href="tel:+74951208895" className="text-sm font-bold text-white hover:text-orange-400 transition-colors block">
                +7 (495) 120-88-95
              </a>
              <a href="mailto:b2b@benchmerch.com" className="text-xs text-orange-400 hover:underline block">
                b2b@benchmerch.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-6 border-t border-gray-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-500">
          <div>© 2026 БЭНЧ Корпоративная Одежда. Все права защищены.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">Политика конфиденциальности</a>
            <a href="#" className="hover:underline">Договор оферты</a>
            <a href="#" className="hover:underline">Карта сайта</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
