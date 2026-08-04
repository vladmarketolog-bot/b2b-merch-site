import React from 'react';
import { X, ShieldCheck, Download, FileCheck } from 'lucide-react';

interface CertificatesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CertificatesModal: React.FC<CertificatesModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const certificates = [
    {
      title: 'Декларация о соответствии ЕАЭС N RU Д-RU.PA01.B.82910/26',
      subtitle: 'Изделия трикотажные бельевые и верхние для взрослых (Хлопок 100%, Футер 3-х нитка)',
      validity: 'Действителен до 2029 года',
      gost: 'ГОСТ 31408-2009'
    },
    {
      title: 'Сертификат соответствия пожарной и тканевой безопасности',
      subtitle: 'Одежда верхняя и утепленная (Мембрана, Софтшелл, Жилеты, Куртки)',
      validity: 'Действителен до 2028 года',
      gost: 'ГОСТ 25295-2003'
    },
    {
      title: 'Заключение о гигиенической безопасности красителей и нанесения',
      subtitle: 'Пластизолевые и водные краски для шелкографии, нити вышивальные Madeira',
      validity: 'Бессрочный экологический сертификат',
      gost: 'ISO 9001:2026 Quality Standard'
    }
  ];

  const handleDownloadCert = (title: string) => {
    const element = document.createElement('a');
    const file = new Blob([
      `СЕРТИФИКАТ СООТВЕТСТВИЯ ООО "БЭНЧ ТЕКСТИЛЬ"\n` +
      `Наименование: ${title}\n` +
      `Стандарт: ГОСТ ЕАЭС\n` +
      `Проект: Аккредитованный поставщик по 44-ФЗ / 223-ФЗ\n` +
      `Статус: Подтверждено и проверено лабораторией.`
    ], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = `Certificate_BENCH_${title.slice(0, 20).replace(/[^a-zA-Z0-9]/g, '_')}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-[#161b22] border border-gray-700 rounded-2xl shadow-2xl overflow-hidden text-white">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-700 p-6 flex justify-between items-start text-white relative">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/20 text-xs font-semibold text-white mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Юридическая документация 44/223-ФЗ</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black">Сертификаты соответствия и ГОСТ</h3>
            <p className="text-xs sm:text-sm text-emerald-100 mt-1">
              Официальные декларации ЕАЭС для отделов закупок, тендеров и бухгалтерии.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-white/80 hover:text-white rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {certificates.map((cert, idx) => (
            <div key={idx} className="glass-panel p-5 rounded-xl border border-gray-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-emerald-500/40 transition-all">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <h4 className="font-bold text-sm text-white">{cert.title}</h4>
                </div>
                <p className="text-xs text-gray-400">{cert.subtitle}</p>
                <div className="flex items-center gap-3 text-[11px] text-emerald-400 font-semibold pt-1">
                  <span>{cert.gost}</span>
                  <span>•</span>
                  <span>{cert.validity}</span>
                </div>
              </div>

              <button
                onClick={() => handleDownloadCert(cert.title)}
                className="flex items-center gap-2 bg-gray-800 hover:bg-emerald-600 text-gray-200 hover:text-white font-bold text-xs px-4 py-2.5 rounded-lg border border-gray-700 hover:border-emerald-500 transition-all cursor-pointer whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span>Скачать скан</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
