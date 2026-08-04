import { useState, useEffect } from 'react';
import type { PageCategory } from './data/pagesData';
import { PAGES_DATA } from './data/pagesData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductSpecsSection } from './components/ProductSpecsSection';
import { FabricMacroGallery } from './components/FabricMacroGallery';
import { CrossSellSection } from './components/CrossSellSection';
import { SuitcaseDetailSection } from './components/SuitcaseDetailSection';
import { DeadlineCalculatorSection } from './components/DeadlineCalculatorSection';
import { GovProcurementSection } from './components/GovProcurementSection';
import { CasesGallerySection } from './components/CasesGallerySection';
import { AboutCompanySection } from './components/AboutCompanySection';
import { ContactsDetailSection } from './components/ContactsDetailSection';
import { QuizCalculator } from './components/QuizCalculator';
import { MerchConstructor } from './components/MerchConstructor';
import { HRPainPoints } from './components/HRPainPoints';
import { PriceMatrix } from './components/PriceMatrix';
import { EEATSection } from './components/EEATSection';
import { FaqSection } from './components/FaqSection';
import { CategoryNav } from './components/CategoryNav';
import { Footer } from './components/Footer';
import { SuitcaseModal } from './components/SuitcaseModal';
import { PdfModal } from './components/PdfModal';
import { SizeGuideModal } from './components/SizeGuideModal';
import { CertificatesModal } from './components/CertificatesModal';
import { Briefcase, ArrowUp } from 'lucide-react';

export function App() {
  const [currentPath, setCurrentPath] = useState<string>('/');
  const [isSuitcaseModalOpen, setIsSuitcaseModalOpen] = useState(false);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [isSizeGuideModalOpen, setIsSizeGuideModalOpen] = useState(false);
  const [isCertificatesModalOpen, setIsCertificatesModalOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const currentPageData: PageCategory = PAGES_DATA[currentPath] || PAGES_DATA['/'];

  // Handle client side route changes
  const handleNavigate = (path: string) => {
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Update browser document Title & Meta Description dynamically for SEO
  useEffect(() => {
    document.title = currentPageData.metaTitle;

    let metaDescTag = document.querySelector('meta[name="description"]');
    if (!metaDescTag) {
      metaDescTag = document.createElement('meta');
      metaDescTag.setAttribute('name', 'description');
      document.head.appendChild(metaDescTag);
    }
    metaDescTag.setAttribute('content', currentPageData.metaDescription);
  }, [currentPageData]);

  // Scroll listener
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToQuiz = () => {
    const quizEl = document.getElementById('quiz-calculator');
    if (quizEl) {
      quizEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToConstructor = () => {
    const constrEl = document.getElementById('merch-constructor');
    if (constrEl) {
      constrEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isProductCategoryPage = [
    '/futbolki-optom/', '/longslivy-optom/', '/svitshoty-optom/',
    '/hudi-optom/', '/tolstovki-optom/', '/zhiletki-optom/',
    '/vetrovki-kurtki-optom/', '/kepki-optom/'
  ].includes(currentPath);

  return (
    <div className="min-h-screen bg-[#0b0f17] text-white flex flex-col selection:bg-orange-500 selection:text-white">
      {/* Navigation Header */}
      <Header
        currentPath={currentPath}
        onNavigate={handleNavigate}
        onOpenSuitcaseModal={() => setIsSuitcaseModalOpen(true)}
        onOpenSizeGuideModal={() => setIsSizeGuideModalOpen(true)}
        onOpenCertificatesModal={() => setIsCertificatesModalOpen(true)}
      />

      {/* Main Content View (Visual Niche Rich Layout) */}
      <main className="flex-grow">
        {/* Hero Section with Interactive Lookbook Strip */}
        <HeroSection
          pageData={currentPageData}
          onOpenSuitcaseModal={() => setIsSuitcaseModalOpen(true)}
          onScrollToQuiz={scrollToQuiz}
          onScrollToConstructor={scrollToConstructor}
        />

        {/* 1. HOMEPAGE ROUTE LAYOUT */}
        {currentPath === '/' && (
          <>
            <MerchConstructor pageData={currentPageData} onOpenSuitcaseModal={() => setIsSuitcaseModalOpen(true)} />
            <FabricMacroGallery />
            <QuizCalculator />
            <HRPainPoints onOpenSuitcaseModal={() => setIsSuitcaseModalOpen(true)} />
            <PriceMatrix onOpenPdfModal={() => setIsPdfModalOpen(true)} />
            <EEATSection onOpenSuitcaseModal={() => setIsSuitcaseModalOpen(true)} />
            <FaqSection />
          </>
        )}

        {/* 2. PRODUCT CATEGORY PAGES LAYOUT */}
        {isProductCategoryPage && (
          <>
            <ProductSpecsSection pageData={currentPageData} onOpenSuitcaseModal={() => setIsSuitcaseModalOpen(true)} />
            <MerchConstructor pageData={currentPageData} onOpenSuitcaseModal={() => setIsSuitcaseModalOpen(true)} />
            <FabricMacroGallery />
            <CrossSellSection currentCategory={currentPageData} onNavigate={handleNavigate} />
            <PriceMatrix onOpenPdfModal={() => setIsPdfModalOpen(true)} />
            <EEATSection onOpenSuitcaseModal={() => setIsSuitcaseModalOpen(true)} />
            <FaqSection />
          </>
        )}

        {/* 3. SUITCASE SERVICE PAGE LAYOUT */}
        {currentPath === '/vyezdnaya-primerka/' && (
          <>
            <SuitcaseDetailSection onOpenSuitcaseModal={() => setIsSuitcaseModalOpen(true)} />
            <FabricMacroGallery />
            <FaqSection />
          </>
        )}

        {/* 4. URGENT SEWING PAGE LAYOUT */}
        {currentPath === '/srochnyj-poshiv/' && (
          <>
            <DeadlineCalculatorSection />
            <EEATSection onOpenSuitcaseModal={() => setIsSuitcaseModalOpen(true)} />
            <FaqSection />
          </>
        )}

        {/* 5. GOV PROCUREMENT PAGE LAYOUT */}
        {currentPath === '/goszakupki-torgi/' && (
          <>
            <GovProcurementSection onOpenCertificatesModal={() => setIsCertificatesModalOpen(true)} />
            <FaqSection />
          </>
        )}

        {/* 6. CASES PORTFOLIO PAGE LAYOUT */}
        {currentPath === '/kejsy/' && (
          <>
            <CasesGallerySection onOpenSuitcaseModal={() => setIsSuitcaseModalOpen(true)} />
          </>
        )}

        {/* 7. ABOUT COMPANY PAGE LAYOUT */}
        {currentPath === '/o-kompanii/' && (
          <>
            <AboutCompanySection />
            <FabricMacroGallery />
          </>
        )}

        {/* 8. CONTACTS PAGE LAYOUT */}
        {currentPath === '/kontakty/' && (
          <>
            <ContactsDetailSection />
          </>
        )}

        {/* Global Flat Category Sitemap */}
        <CategoryNav currentPath={currentPath} onNavigate={handleNavigate} />
      </main>

      {/* Footer with Schema.org microdata */}
      <Footer pageData={currentPageData} onNavigate={handleNavigate} />

      {/* Suitcase Request Modal */}
      <SuitcaseModal isOpen={isSuitcaseModalOpen} onClose={() => setIsSuitcaseModalOpen(false)} />

      {/* Personalized PDF CP Modal */}
      <PdfModal isOpen={isPdfModalOpen} onClose={() => setIsPdfModalOpen(false)} />

      {/* Size Guide Modal */}
      <SizeGuideModal isOpen={isSizeGuideModalOpen} onClose={() => setIsSizeGuideModalOpen(false)} />

      {/* Certificates Modal */}
      <CertificatesModal isOpen={isCertificatesModalOpen} onClose={() => setIsCertificatesModalOpen(false)} />

      {/* Sticky Floating Action Button (Mobile & Desktop) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        <button
          onClick={() => setIsSuitcaseModalOpen(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-extrabold text-xs px-4 py-3 rounded-full shadow-2xl shadow-orange-500/50 transition-all transform hover:scale-105 active:scale-95 cursor-pointer border border-white/20"
        >
          <Briefcase className="w-4 h-4 animate-bounce" />
          <span className="hidden sm:inline">Чемодан образцов</span>
        </button>

        {showBackToTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-10 h-10 rounded-full bg-gray-800/90 border border-gray-700 text-gray-300 hover:text-white flex items-center justify-center shadow-lg transition-all cursor-pointer hover:bg-gray-700"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
export default App;
