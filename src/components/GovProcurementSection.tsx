import React, { useState } from 'react';
import { ShieldCheck, FileText, Download, Building2, Send, FileCheck } from 'lucide-react';

interface GovProcurementSectionProps {
  onOpenCertificatesModal: () => void;
}

export const GovProcurementSection: React.FC<GovProcurementSectionProps> = ({ onOpenCertificatesModal }) => {
  const [inn, setInn] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleDownloadTZ = () => {
    const element = document.createElement('a');
    const file = new Blob([
      `ТИПОВОЕ ТЕХНИЧЕСКОЕ ЗАДАНИЕ (ТЗ) НА ПОШИВ ФОРМЕННОЙ ОДЕЖДЫ\n` +
      `Соответствует требованиям 44-ФЗ и 223-ФЗ\n\n` +
      `1. Предмет закупки: Пошив трикотажной и форменной одежды с нанесением символики.\n` +
      `2. Стандарты качества: ГОСТ 31408-2009, ГОСТ 25295-2003.\n` +
      `3. Условия оплаты: Оплата по факту приемки товара / Казначейское сопровождение.\n` +
      `4. Аккредитованный поставщик: ООО "БЭНЧ ТЕКСТИЛЬ" ИНН 1655489012.`
    ], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = `Sample_TZ_GovProcurement_BENCH.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section className="py-16 bg-[#0d1117] border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Госзакупки 44-ФЗ и 223-ФЗ</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            Аккредитованный поставщик форменной одежды
          </h2>
          <p className="text-sm text-gray-300">
            Казначейское сопровождение, ЭДО (СБИС/Диадок), работа по факту приемки и предоставление полного пакета ГОСТ деклараций ЕАЭС.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start mb-12">
          {/* Company Procurement Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-panel p-6 rounded-2xl border border-gray-800 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Building2 className="w-5 h-5 text-blue-400" />
                <span>Карточка аккредитованного поставщика</span>
              </h3>

              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-gray-900 rounded-lg border border-gray-800">
                  <div className="text-gray-400">Наименование:</div>
                  <div className="font-bold text-white mt-0.5">ООО «БЭНЧ ТЕКСТИЛЬ»</div>
                </div>
                <div className="p-3 bg-gray-900 rounded-lg border border-gray-800">
                  <div className="text-gray-400">ИНН / КПП:</div>
                  <div className="font-bold text-emerald-400 mt-0.5">1655489012 / 165501001</div>
                </div>
                <div className="p-3 bg-gray-900 rounded-lg border border-gray-800">
                  <div className="text-gray-400">Электронный документооборот:</div>
                  <div className="font-bold text-white mt-0.5">СБИС / Диадок / Контур</div>
                </div>
                <div className="p-3 bg-gray-900 rounded-lg border border-gray-800">
                  <div className="text-gray-400">Условия оплаты:</div>
                  <div className="font-bold text-white mt-0.5">Постоплата по факту приемки</div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  onClick={onOpenCertificatesModal}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all cursor-pointer"
                >
                  <FileCheck className="w-4 h-4" />
                  <span>Скачать декларации ЕАЭС</span>
                </button>

                <button
                  onClick={handleDownloadTZ}
                  className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-gray-200 font-bold text-xs px-4 py-2.5 rounded-xl border border-gray-700 transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Скачать шаблон ТЗ для тендера</span>
                </button>
              </div>
            </div>
          </div>

          {/* Direct Quotation Request Form for Procurement Officers */}
          <div className="lg:col-span-5 glass-panel p-6 sm:p-8 rounded-2xl border border-gray-700 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-400" />
              <span>Запросить коммерческое предложение (КП) по 44/223-ФЗ</span>
            </h3>

            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">ИНН вашей организации:</label>
                  <input
                    type="text"
                    required
                    placeholder="7700000000"
                    value={inn}
                    onChange={(e) => setInn(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Телефон контрактного управляющего:</label>
                  <input
                    type="tel"
                    required
                    placeholder="+7 (999) 000-00-00"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold text-xs py-3.5 rounded-xl shadow-lg cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Сформировать КП с обоснованием НМЦК</span>
                </button>
              </form>
            ) : (
              <div className="p-4 bg-emerald-500/20 text-emerald-300 rounded-xl border border-emerald-500/40 text-xs text-center font-bold">
                ✓ Запрос расчёта по ИНН {inn} принят тендерным отделом. КП с печатью будет направлено в течение 10 минут.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
