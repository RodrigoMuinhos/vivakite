import { Instagram, Globe, Menu } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router";
import logoImage from "@/assets/305317f67e37f5a50db08f3c7bb6b449cd446d4d.png";
import { useLanguage, Language } from "@/contexts/LanguageContext";
import { getTranslation } from "@/translations/translations";
import { useState } from "react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/app/components/ui/sheet";

export function Header() {
  const { language, setLanguage } = useLanguage();
  const t = getTranslation(language);
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const languageNames: Record<Language, string> = {
    pt: 'PT',
    es: 'ES',
    en: 'EN',
  };

  const scrollToSection = (sectionId: string) => {
    // Se já estamos na home, faz scroll direto
    if (location.pathname === '/') {
      const element = document.getElementById(sectionId);
      if (element) {
        const headerOffset = 100; // Altura do header fixo
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    } else {
      // Se estamos em outra página, navega para home com hash
      navigate(`/#${sectionId}`);
    }
  };

  const goToHome = () => {
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
  };

  return (
    <header className="bg-white sticky top-0 z-50 shadow-md border-b border-[#E68B67]/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-2 sm:py-4">
          <button onClick={goToHome} className="flex items-center gap-2 sm:gap-3 group min-w-0">
            <img src={logoImage} alt="VIVA KITE EXPERIENCE logo" className="h-10 sm:h-14 w-auto group-hover:scale-105 transition-transform" />
            {/* Best mobile UX: logo-only on very small screens; show brand text from sm+ */}
            <span className="hidden sm:inline text-2xl font-bold text-[#087167] tracking-tight">
              {t.header.brand}
            </span>
          </button>
          
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Mobile Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-[#087167] hover:bg-gray-100 transition-colors"
                  aria-label="Open menu"
                >
                  <Menu className="w-6 h-6" />
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="bg-white">
                <SheetHeader className="pb-2">
                  <SheetTitle className="text-[#087167]">{t.header.brand}</SheetTitle>
                </SheetHeader>

                <nav className="px-4 pb-4">
                  <ul className="flex flex-col gap-2">
                    <li>
                      <SheetClose asChild>
                        <button
                          type="button"
                          onClick={() => {
                            setMobileMenuOpen(false);
                            goToHome();
                          }}
                          className="w-full text-left rounded-lg px-3 py-2 font-semibold text-[#087167] hover:bg-[#087167]/10 transition-colors"
                        >
                          {t.header.nav.home}
                        </button>
                      </SheetClose>
                    </li>
                    <li>
                      <SheetClose asChild>
                        <button
                          type="button"
                          onClick={() => {
                            setMobileMenuOpen(false);
                            scrollToSection('clases');
                          }}
                          className="w-full text-left rounded-lg px-3 py-2 font-semibold text-[#087167] hover:bg-[#087167]/10 transition-colors"
                        >
                          {t.header.nav.classes}
                        </button>
                      </SheetClose>
                    </li>
                    <li>
                      <SheetClose asChild>
                        <button
                          type="button"
                          onClick={() => {
                            setMobileMenuOpen(false);
                            scrollToSection('downwinds');
                          }}
                          className="w-full text-left rounded-lg px-3 py-2 font-semibold text-[#087167] hover:bg-[#087167]/10 transition-colors"
                        >
                          {t.header.nav.downwinds}
                        </button>
                      </SheetClose>
                    </li>
                    <li>
                      <SheetClose asChild>
                        <button
                          type="button"
                          onClick={() => {
                            setMobileMenuOpen(false);
                            scrollToSection('kitetrips');
                          }}
                          className="w-full text-left rounded-lg px-3 py-2 font-semibold text-[#087167] hover:bg-[#087167]/10 transition-colors"
                        >
                          {t.header.nav.kitetrips}
                        </button>
                      </SheetClose>
                    </li>
                    <li>
                      <SheetClose asChild>
                        <Link
                          to="/productos"
                          onClick={() => setMobileMenuOpen(false)}
                          className="block rounded-lg px-3 py-2 font-semibold text-[#087167] hover:bg-[#087167]/10 transition-colors"
                        >
                          {t.header.nav.store}
                        </Link>
                      </SheetClose>
                    </li>
                    <li>
                      <SheetClose asChild>
                        <button
                          type="button"
                          onClick={() => {
                            setMobileMenuOpen(false);
                            scrollToSection('contacto');
                          }}
                          className="w-full text-left rounded-lg px-3 py-2 font-semibold text-[#087167] hover:bg-[#087167]/10 transition-colors"
                        >
                          {t.header.nav.contact}
                        </button>
                      </SheetClose>
                    </li>
                  </ul>
                </nav>
              </SheetContent>
            </Sheet>

            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setLanguageMenuOpen(!languageMenuOpen)}
                className="flex items-center gap-2 px-2 sm:px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors text-[#087167] font-semibold"
              >
                <Globe className="w-5 h-5" />
                <span>{languageNames[language]}</span>
              </button>
              
              {languageMenuOpen && (
                <div className="absolute right-0 mt-2 bg-white shadow-lg rounded-lg border border-gray-200 py-1 min-w-[100px]">
                  {Object.entries(languageNames).map(([lang, name]) => (
                    <button
                      key={lang}
                      onClick={() => {
                        setLanguage(lang as Language);
                        setLanguageMenuOpen(false);
                      }}
                      className={`w-full px-4 py-2 text-left hover:bg-gray-100 transition-colors ${
                        language === lang ? 'bg-[#087167]/10 text-[#087167] font-bold' : 'text-gray-700'
                      }`}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <a 
              href="https://www.instagram.com/viva_kitexperience/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#E68B67] hover:text-[#087167] transition-colors"
            >
              <Instagram className="w-5 h-5 sm:w-6 sm:h-6" />
            </a>
          </div>
        </div>
      </div>
      
      <nav className="hidden md:block bg-gradient-to-r from-[#087167] via-[#086961] to-[#075b54]">
        <div className="container mx-auto px-4">
          <ul className="flex items-center justify-center flex-wrap gap-4 lg:gap-8 py-2 lg:py-3 text-sm lg:text-base">
            <li>
              <button onClick={goToHome} className="text-white hover:text-[#FAF5E0] transition-colors font-semibold tracking-wide">
                {t.header.nav.home}
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('clases')} 
                className="text-white hover:text-[#FAF5E0] transition-colors font-semibold tracking-wide"
              >
                {t.header.nav.classes}
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('downwinds')} 
                className="text-white hover:text-[#FAF5E0] transition-colors font-semibold tracking-wide"
              >
                {t.header.nav.downwinds}
              </button>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('kitetrips')} 
                className="text-white hover:text-[#FAF5E0] transition-colors font-semibold tracking-wide"
              >
                {t.header.nav.kitetrips}
              </button>
            </li>
            <li>
              <Link to="/productos" className="text-white hover:text-[#FAF5E0] transition-colors font-semibold tracking-wide">
                {t.header.nav.store}
              </Link>
            </li>
            <li>
              <button 
                onClick={() => scrollToSection('contacto')} 
                className="text-white hover:text-[#FAF5E0] transition-colors font-semibold tracking-wide"
              >
                {t.header.nav.contact}
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}