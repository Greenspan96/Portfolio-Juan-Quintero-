import { useRef } from 'react';
import { InteractiveDotsCanvas } from '../components/InteractiveDotsCanvas';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  DISCIPLINES,
  getProjectsByDiscipline,
  type DisciplineId,
} from '../data/portfolioData';

interface DisciplinePageProps {
  discipline: DisciplineId;
  onNavigate: (path: string) => void;
}

const DISCIPLINE_LINKS: { id: DisciplineId; path: string; label: string }[] = [
  { id: 'industrial-design', path: '/industrial-design', label: 'Industrial Design' },
  { id: 'graphic-design', path: '/graphic-design', label: 'Graphic Design' },
  { id: 'ux-ui', path: '/ux-ui', label: 'UX/UI' },
];

export function DisciplinePage({ discipline, onNavigate }: DisciplinePageProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const meta = DISCIPLINES[discipline];
  const projects = getProjectsByDiscipline(discipline);
  const hasRealDescription = meta.description && !meta.description.startsWith('TODO');

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <>
      {/* HERO SECTION WITH INTERACTIVE DOTS GRID */}
      <section
        ref={heroRef}
        id="hero-section"
        className="w-full relative overflow-hidden bg-gradient-to-b from-[#E0EAF5]/70 via-white to-white py-20 md:py-28 flex items-center justify-center"
      >
        <InteractiveDotsCanvas containerRef={heroRef} />
        <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-[#E0EAF5]/40 blur-3xl z-0 pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-[#FF8E2B]/10 blur-3xl z-0 pointer-events-none" />

        <div className="max-w-[1240px] w-full mx-auto px-6 relative z-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="back-to-top text-xs uppercase tracking-wider bg-white/80 backdrop-blur-sm"
            >
              <span>← Back</span>
            </a>

            <div className="flex flex-wrap items-center gap-2">
              {DISCIPLINE_LINKS.map((item) => {
                const isActive = item.id === discipline;
                return (
                  <a
                    key={item.id}
                    href={item.path}
                    onClick={(e) => handleLink(e, item.path)}
                    className={`px-3.5 py-1.5 rounded-full font-oswald uppercase text-xs tracking-wider border transition-colors ${
                      isActive
                        ? 'bg-brandNavy text-white border-brandNavy'
                        : 'bg-white/85 text-brandNavy border-brandNavy/20 hover:border-brandNavy'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="max-w-[900px] mx-auto text-center flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#0D2137]/15 shadow-sm mb-6">
              <span className="w-2.5 h-2.5 rounded-full bg-brandOrange animate-pulse" aria-hidden="true" />
              <span className="font-oswald uppercase tracking-widest text-xs font-semibold text-brandNavy">
                {meta.kicker}
              </span>
            </div>
            <h1 className="font-oswald text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tight text-brandNavy leading-[1.05]">
              {meta.heading}
            </h1>
            <div className="w-16 h-1 bg-brandOrange mx-auto mt-5 rounded-full" />
            {hasRealDescription && (
              <p className="font-lato font-normal text-lg sm:text-xl text-[#0D2137]/80 max-w-2xl mt-5 leading-relaxed">
                {meta.description}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* PROJECTS SHOWCASE SECTION */}
      <section
        id={meta.sectionId}
        className="w-full bg-brandBlueSoft py-16 md:py-24 border-t border-[#0D2137]/10"
      >
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="flex flex-col gap-10">
            {projects.map((project) => {
              const summaryText = project.cardSummary.startsWith('TODO')
                ? project.subtitle
                : project.cardSummary;
              return (
                <a
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  onClick={(e) => handleLink(e, `/projects/${project.slug}`)}
                  className="product-banner-card group relative block w-full h-[340px] sm:h-[400px] md:h-[430px] shadow-md"
                >
                  <ImageWithFallback
                    src={project.coverImage.src}
                    alt={project.coverImage.alt}
                    fallbackLabel={project.cardTitle}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0D2137]/95 via-[#0D2137]/70 to-[#0D2137]/20 flex flex-col justify-between p-8 sm:p-10 md:p-12 text-white">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 font-oswald uppercase text-xs tracking-widest text-brandBlueSoft">
                        {project.cardNumber}
                      </span>
                      <span className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white group-hover:bg-brandOrange group-hover:border-brandOrange transition-colors">
                        <span className="material-symbols-outlined text-lg">arrow_outward</span>
                      </span>
                    </div>
                    <div className="max-w-xl">
                      <h2 className="font-oswald text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight text-white mb-3">
                        {project.cardTitle}
                      </h2>
                      <p className="font-lato text-sm sm:text-base text-brandBlueSoft/90 leading-relaxed mb-5">
                        {summaryText}
                      </p>
                      <div className="inline-flex items-center gap-2 text-brandOrange font-lato font-bold text-sm group-hover:translate-x-1.5 transition-transform">
                        <span>View project</span>
                        <span className="material-symbols-outlined text-base">arrow_forward</span>
                      </div>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
