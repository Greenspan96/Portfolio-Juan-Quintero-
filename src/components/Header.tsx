import { useState } from 'react';
import { BRAND_ASSETS, CONTACT_INFO } from '../data/portfolioData';
import { ImageWithFallback } from './ImageWithFallback';

export type ActiveNavSection = 'home' | 'about' | 'industrial' | 'graphic' | 'uxui' | 'none';

interface HeaderProps {
  activeSection: ActiveNavSection;
  onNavigate: (path: string) => void;
}

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#E1EDF4]/85 backdrop-blur-md border-b border-[#0D2137]/10 transition-all duration-300">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          aria-label="Juan Quintero - Home"
          className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brandNavy rounded-xl shrink-0"
        >
          <div className="w-10 h-10 rounded-xl bg-white border-2 border-brandNavy p-0.5 flex items-center justify-center overflow-hidden shadow-sm">
            <ImageWithFallback
              src={BRAND_ASSETS.logoUrl}
              alt="Juan Quintero Logo"
              fallbackLabel="JQ"
              className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-105"
            />
          </div>
          <span className="font-oswald uppercase text-xl font-bold tracking-wider text-brandNavy hidden sm:inline-block whitespace-nowrap">
            JUAN QUINTERO
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-2 lg:gap-4">
          <a
            href="/about"
            onClick={(e) => handleLinkClick(e, '/about')}
            aria-current={activeSection === 'about' ? 'page' : undefined}
            className={`nav-pill-link ${activeSection === 'about' ? 'nav-pill-active' : ''}`}
          >
            About Me
          </a>
          <a
            href="/industrial-design"
            onClick={(e) => handleLinkClick(e, '/industrial-design')}
            aria-current={activeSection === 'industrial' ? 'page' : undefined}
            className={`nav-pill-link ${activeSection === 'industrial' ? 'nav-pill-active' : ''}`}
          >
            Industrial Design
          </a>
          <a
            href="/graphic-design"
            onClick={(e) => handleLinkClick(e, '/graphic-design')}
            aria-current={activeSection === 'graphic' ? 'page' : undefined}
            className={`nav-pill-link ${activeSection === 'graphic' ? 'nav-pill-active' : ''}`}
          >
            Graphic Design
          </a>
          <a
            href="/ux-ui"
            onClick={(e) => handleLinkClick(e, '/ux-ui')}
            aria-current={activeSection === 'uxui' ? 'page' : undefined}
            className={`nav-pill-link ${activeSection === 'uxui' ? 'nav-pill-active' : ''}`}
          >
            UX/UI
          </a>
        </nav>

        {/* Action Button & Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/about#contact"
            onClick={(e) => handleLinkClick(e, '/about#contact')}
            className="resume-button px-5 py-2 text-xs md:text-sm tracking-wider whitespace-nowrap"
          >
            Contact Me
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-full text-brandNavy hover:bg-brandBlueSoft transition cursor-pointer"
          >
            <span className="material-symbols-outlined text-[28px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-lg border-b border-brandNavy/10 px-6 py-4 flex flex-col gap-3">
          <a
            href="/about"
            onClick={(e) => handleLinkClick(e, '/about')}
            className={`py-2 text-base font-bold ${
              activeSection === 'about'
                ? 'text-brandOrangeAccessible'
                : 'text-brandNavy hover:text-brandOrangeAccessible'
            }`}
          >
            About Me
          </a>
          <a
            href="/industrial-design"
            onClick={(e) => handleLinkClick(e, '/industrial-design')}
            className={`py-2 text-base font-bold ${
              activeSection === 'industrial'
                ? 'text-brandOrangeAccessible'
                : 'text-brandNavy hover:text-brandOrangeAccessible'
            }`}
          >
            Industrial Design
          </a>
          <a
            href="/graphic-design"
            onClick={(e) => handleLinkClick(e, '/graphic-design')}
            className={`py-2 text-base font-bold ${
              activeSection === 'graphic'
                ? 'text-brandOrangeAccessible'
                : 'text-brandNavy hover:text-brandOrangeAccessible'
            }`}
          >
            Graphic Design
          </a>
          <a
            href="/ux-ui"
            onClick={(e) => handleLinkClick(e, '/ux-ui')}
            className={`py-2 text-base font-bold ${
              activeSection === 'uxui'
                ? 'text-brandOrangeAccessible'
                : 'text-brandNavy hover:text-brandOrangeAccessible'
            }`}
          >
            UX/UI
          </a>
          <a
            href="/#project-overview"
            onClick={(e) => handleLinkClick(e, '/#project-overview')}
            className="py-2 text-base font-bold text-brandOrangeAccessible"
          >
            Projects
          </a>
          <div className="pt-2">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="resume-button w-full py-2.5 text-center text-sm"
            >
              {CONTACT_INFO.email}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
