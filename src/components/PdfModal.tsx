import React, { useState } from 'react';
import { X, FileText, Download, Check, Building2, User, Phone } from 'lucide-react';

interface PdfModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PdfModal: React.FC<PdfModalProps> = ({ isOpen, onClose }) => {
  const [companyName, setCompanyName] = useState('ООО "Яндекс"');
  const [contactName, setContactName] = useState('Анна');
  const [phone, setPhone] = useState('+7 (999) 000-00-00');
  const [isGenerated, setIsGenerated] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  if (!isOpen) return null;

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      setIsGenerated(true);
    }, 1200);
  };

  const handleDownload = () => {
    // Simulate real file download
    const element = document.createElement('a');
    const file = new Blob([
      `ОФИЦИАЛЬНОЕ КОММЕРЧЕСКОЕ ПРЕДЛОЖЕНИЕ БЭНЧ B2B\n` +
      `Кому: ${companyName} (${contactName})\n` +
      `Дата: 30.07.2026\n` +
      `Телефон: ${phone}\n\n` +
      `1. Футболка Оверсайз 240g (100 шт) - 490 руб/шт\n` +
      `2. Худи Оверсайз 380g (100 шт) - 1 290 руб/шт\n` +
      `3. Свитшот 3-х нитка (100 шт) - 990 руб/шт\n\n` +
      `Итого со скидкой 18%: 277 000 руб.\n` +
      `Бесплатная опция: Выезд с «Чемоданом образцов» за 2 часа.\n` +
      `Гарантия сроков по договору: -1% в день.\n` +
      `ООО "БЭНЧ ТЕКСТИЛЬ" ИНН 1655489012`
    ], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = `KP_BENCH_${companyName.replace(/[^a-zA-Z0-9]/g, '_')}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-[#161b22] border border-gray-700 rounded-2xl shadow-2xl overflow-hidden text-white">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 flex justify-between items-start text-white relative">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/20 text-xs font-semibold text-white mb-2">
              <FileText className="w-3.5 h-3.5" />
              <span>Персонализированный PDF-Генератор</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black">Скачать КП для вашей компании</h3>
            <p className="text-xs text-blue-100 mt-1">
              Сформируем официальную смету и презентацию материалов с реквизитами за 5 секунд.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-white/80 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {!isGenerated ? (
            <form onSubmit={handleGenerate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Название вашей компании (для КП):</label>
                <div className="relative">
                  <Building2 className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    required
                    placeholder="ООО Яндекс, АО Альфа-Банк..."
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg pl-9 pr-3 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Ваше имя (HR / Маркетолог):</label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                    <input
                      type="text"
                      required
                      placeholder="Анна"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full bg-gray-900 border border-gray-700 rounded-lg pl-9 pr-3 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Телефон для отправки копия в мессенджер:</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                    <input
                      type="tel"
                      required
                      placeholder="+7 (999) 000-00-00"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-gray-900 border border-gray-700 rounded-lg pl-9 pr-3 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isDownloading}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold text-sm py-3.5 rounded-xl shadow-lg cursor-pointer"
              >
                {isDownloading ? (
                  <span className="animate-pulse">Формирование именного PDF...</span>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Сформировать и скачать КП</span>
                  </>
                )}
              </button>
            </form>
          ) : (
            <div className="text-center py-6 space-y-4 animate-in zoom-in-95">
              <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40">
                <Check className="w-7 h-7 stroke-[3]" />
              </div>
              <h4 className="text-xl font-bold text-white">КП для {companyName} сформировано!</h4>
              <p className="text-xs text-gray-300 max-w-sm mx-auto">
                Официальный документ содержит прайс-лист 2026, тиражные скидки, стандарты ГОСТ и печать компании ООО «БЭНЧ ТЕКСТИЛЬ».
              </p>

              <button
                onClick={handleDownload}
                className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-sm py-3.5 rounded-xl shadow-lg cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Сохранить файл себе на ПК</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
