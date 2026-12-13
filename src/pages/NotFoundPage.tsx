import { useRef } from 'react';
import { InteractiveDotsCanvas } from '../components/InteractiveDotsCanvas';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  const heroRef = useRef<HTMLElement | null>(null);

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <section
      ref={heroRef}
      id="hero-section"
      className="w-full flex-grow relative overflow-hidden bg-gradient-to-b from-[#E0EAF5]/70 via-white to-white py-16 md:py-24 flex items-center justify-center"
    >
      <InteractiveDotsCanvas containerRef={heroRef} />
      <div className="absolute top-12 left-10 w-64 h-64 rounded-full bg-[#E0EAF5]/40 blur-3xl z-0 pointer-events-none" />
      <div className="absolute bottom-12 right-10 w-80 h-80 rounded-full bg-[#FF8E2B]/10 blur-3xl z-0 pointer-events-none" />

      <div className="max-w-[1100px] w-full mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#0D2137]/15 shadow-sm mb-6">
          <span className="w-2.5 h-2.5 rounded-full bg-brandOrange" aria-hidden="true" />
          <span className="font-oswald uppercase tracking-widest text-xs font-semibold text-brandNavy">
            Error 404 · Off the Grid
          </span>
        </div>

        <div className="relative inline-flex items-center justify-center select-none mb-2">
          <span className="font-oswald font-bold text-[112px] sm:text-[148px] md:text-[176px] leading-none tracking-tight text-brandNavy tabular-nums">
            4<span className="text-brandOrangeAccessible">0</span>4
          </span>
        </div>

        <h1 className="font-oswald text-3xl sm:text-5xl font-bold uppercase tracking-tight text-brandNavy">
          Page Not Found
        </h1>
        <div className="w-16 h-1 bg-brandOrange mx-auto mt-4 rounded-full" />
        <p className="font-lato text-base sm:text-lg text-brandNavy/80 max-w-xl mt-5 leading-relaxed text-pretty">
          Looks like this prototype took a wrong turn. The page you’re looking for doesn’t exist or has been moved.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="resume-button px-8 py-3.5 text-sm sm:text-base bg-brandNavy !text-white hover:!bg-brandOrange hover:!border-brandOrange"
          >
            Back to Home
          </a>
          <a
            href="/about#contact"
            onClick={(e) => handleLink(e, '/about#contact')}
            className="resume-button px-8 py-3.5 text-sm sm:text-base bg-white/80 backdrop-blur-sm"
          >
            Contact Me
          </a>
        </div>

        {/* Quick Discipline Recovery Cards */}
        <div className="w-full mt-16 pt-12 border-t border-[#0D2137]/10">
          <p className="font-oswald uppercase text-xs font-bold tracking-widest text-[#9A4000] mb-6">
            Or jump directly into a discipline
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <a
              href="/industrial-design"
              onClick={(e) => handleLink(e, '/industrial-design')}
              className="recovery-card p-6 flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-4">
                <span className="w-12 h-12 rounded-2xl bg-brandBlueSoft border-2 border-brandNavy flex items-center justify-center text-brandNavy group-hover:bg-brandOrange group-hover:border-brandOrange group-hover:text-white transition-colors shrink-0">
                  <span className="material-symbols-outlined text-2xl">precision_manufacturing</span>
                </span>
                <div>
                  <h2 className="font-oswald text-xl font-bold uppercase text-brandNavy">
                    Industrial Design
                  </h2>
                  <p className="font-lato text-xs text-brandNavy/75 mt-0.5">
                    Furniture, 3D printing &amp; packaging
                  </p>
                </div>
              </div>
              <span className="material-symbols-outlined text-brandNavy group-hover:text-brandOrange group-hover:translate-x-1 transition-all">
                arrow_forward
              </span>
            </a>

            <a
              href="/graphic-design"
              onClick={(e) => handleLink(e, '/graphic-design')}
              className="recovery-card p-6 flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-4">
                <span className="w-12 h-12 rounded-2xl bg-brandBlueSoft border-2 border-brandNavy flex items-center justify-center text-brandNavy group-hover:bg-brandOrange group-hover:border-brandOrange group-hover:text-white transition-colors shrink-0">
                  <span className="material-symbols-outlined text-2xl">draw</span>
                </span>
                <div>
                  <h2 className="font-oswald text-xl font-bold uppercase text-brandNavy">
                    Graphic Design
                  </h2>
                  <p className="font-lato text-xs text-brandNavy/75 mt-0.5">
                    Brand identity, print &amp; editorial
                  </p>
                </div>
              </div>
              <span className="material-symbols-outlined text-brandNavy group-hover:text-brandOrange group-hover:translate-x-1 transition-all">
                arrow_forward
              </span>
            </a>

            <a
              href="/ux-ui"
              onClick={(e) => handleLink(e, '/ux-ui')}
              className="recovery-card p-6 flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-4">
                <span className="w-12 h-12 rounded-2xl bg-brandBlueSoft border-2 border-brandNavy flex items-center justify-center text-brandNavy group-hover:bg-brandOrange group-hover:border-brandOrange group-hover:text-white transition-colors shrink-0">
                  <span className="material-symbols-outlined text-2xl">touch_app</span>
                </span>
                <div>
                  <h2 className="font-oswald text-xl font-bold uppercase text-brandNavy">
                    UX/UI Design
                  </h2>
                  <p className="font-lato text-xs text-brandNavy/75 mt-0.5">
                    Research, prototypes &amp; service design
                  </p>
                </div>
              </div>
              <span className="material-symbols-outlined text-brandNavy group-hover:text-brandOrange group-hover:translate-x-1 transition-all">
                arrow_forward
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
