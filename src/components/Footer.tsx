import { CONTACT_INFO } from '../data/portfolioData';
import type { ActiveNavSection } from './Header';

interface FooterProps {
  activeSection: ActiveNavSection;
  onNavigate: (path: string) => void;
  showProjectsLink?: boolean;
  topMargin?: boolean;
}

export function Footer({
  activeSection,
  onNavigate,
  showProjectsLink = false,
  topMargin = false,
}: FooterProps) {
  const handleScrollTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer
      className={`w-full bg-brandBlueSoft text-brandNavy border-t border-brandNavy/15 ${
        topMargin ? 'mt-8' : ''
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-12 py-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b border-brandNavy/20">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-brandOrange" aria-hidden="true" />
              <span className="font-oswald uppercase text-xl font-bold tracking-wider text-brandNavy">
                Juan Quintero
              </span>
            </div>
            <p className="font-lato text-sm text-brandNavy/75 max-w-md">
              Industrial, Visual &amp; UX Architect designing thoughtful physical products and seamless digital software.
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={handleScrollTop}
              className="back-to-top text-xs uppercase tracking-wider cursor-pointer"
            >
              <span>↑ Back to Top</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 py-10 border-b border-brandNavy/20">
          {/* Column 1: Navigation */}
          <div className="flex flex-col gap-3">
            <span className="font-oswald uppercase text-xs font-bold tracking-widest text-brandNavy">
              Navigation
            </span>
            <div className="flex flex-col gap-2 font-lato text-sm text-brandNavy/80">
              <a
                href="/about"
                onClick={(e) => handleLink(e, '/about')}
                className={`hover:text-brandOrangeAccessible transition-colors ${
                  activeSection === 'about' ? 'font-bold text-brandNavy' : ''
                }`}
              >
                About Me
              </a>
              <a
                href="/industrial-design"
                onClick={(e) => handleLink(e, '/industrial-design')}
                className={`hover:text-brandOrangeAccessible transition-colors ${
                  activeSection === 'industrial' ? 'font-bold text-brandNavy' : ''
                }`}
              >
                Industrial Design
              </a>
              <a
                href="/graphic-design"
                onClick={(e) => handleLink(e, '/graphic-design')}
                className={`hover:text-brandOrangeAccessible transition-colors ${
                  activeSection === 'graphic' ? 'font-bold text-brandNavy' : ''
                }`}
              >
                Graphic Design
              </a>
              <a
                href="/ux-ui"
                onClick={(e) => handleLink(e, '/ux-ui')}
                className={`hover:text-brandOrangeAccessible transition-colors ${
                  activeSection === 'uxui' ? 'font-bold text-brandNavy' : ''
                }`}
              >
                UX/UI
              </a>
              {showProjectsLink && (
                <a
                  href="/#project-overview"
                  onClick={(e) => handleLink(e, '/#project-overview')}
                  className="hover:text-brandOrangeAccessible transition-colors"
                >
                  Projects
                </a>
              )}
            </div>
          </div>

          {/* Column 2: Social Media */}
          <div className="flex flex-col gap-3">
            <span className="font-oswald uppercase text-xs font-bold tracking-widest text-brandNavy">
              Social Presence
            </span>
            <div className="flex flex-col gap-2.5 font-lato text-sm text-brandNavy/80">
              <a
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brandLinkHover transition-colors flex items-center gap-2"
              >
                <svg
                  className="w-4 h-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
                <span>LinkedIn</span>
                <span className="material-symbols-outlined text-[14px]">open_in_new</span>
              </a>
              <a
                href={CONTACT_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brandLinkHover transition-colors flex items-center gap-2"
              >
                <svg
                  className="w-4 h-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z" />
                </svg>
                <span>Instagram</span>
                <span className="material-symbols-outlined text-[14px]">open_in_new</span>
              </a>
              <a
                href={CONTACT_INFO.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brandLinkHover transition-colors flex items-center gap-2"
              >
                <svg
                  className="w-4 h-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20.07 7.1H15.2v1.22h4.87V7.1ZM9.53 11.46c.88-.42 1.38-1.15 1.38-2.25 0-2.16-1.6-2.98-3.82-2.98H2v11.54h5.35c2.28 0 4.21-1.08 4.21-3.43 0-1.45-.72-2.48-2.03-2.88ZM4.46 8.21h2.25c.93 0 1.72.27 1.72 1.29 0 .93-.64 1.36-1.56 1.36H4.46V8.21Zm2.52 7.57H4.46v-3.09h2.63c1.09 0 1.88.45 1.88 1.56 0 1.13-.83 1.53-1.99 1.53Zm10.7-6.37c-2.66 0-4.46 1.98-4.46 4.42 0 2.55 1.72 4.31 4.46 4.31 2.02 0 3.43-.9 4.11-2.63h-2.12c-.34.61-.93.92-1.87.92-1.36 0-2.14-.72-2.24-2h6.45c.14-2.89-1.37-5.02-4.33-5.02Zm-2.1 3.55c.18-1.07.88-1.8 2.04-1.8 1.15 0 1.83.71 1.96 1.8h-4Z" />
                </svg>
                <span>Behance</span>
                <span className="material-symbols-outlined text-[14px]">open_in_new</span>
              </a>
            </div>
          </div>

          {/* Column 3: Contact Details */}
          <div className="flex flex-col gap-3 sm:col-span-2">
            <span className="font-oswald uppercase text-xs font-bold tracking-widest text-brandNavy">
              Direct Contact
            </span>
            <p className="font-lato text-sm text-brandNavy/80">
              Have an idea worth exploring? Let&apos;s make something meaningful together.
            </p>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="font-oswald text-lg font-bold text-brandNavy hover:text-brandOrangeAccessible transition-colors"
            >
              Contact: {CONTACT_INFO.email}
            </a>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-lato text-xs text-brandNavy/70">
          <p>© 2027 Juan Quintero. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
