import { useMemo, useRef, useState } from 'react';
import { InteractiveDotsCanvas } from '../components/InteractiveDotsCanvas';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  BRAND_ASSETS,
  DISCIPLINES,
  HOME_CONTENT,
  PROJECTS,
  type DisciplineId,
  type ProjectCaseStudy,
} from '../data/portfolioData';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onOpenResume: () => void;
}

type FilterOption = 'all' | DisciplineId;

function getCardImage(project: ProjectCaseStudy) {
  const overviewAsset = project.imagesUsed.find((img) => img.usage === 'home-overview-card');
  if (overviewAsset) {
    return { src: overviewAsset.publicPath, alt: overviewAsset.alt };
  }
  return project.coverImage;
}

export function HomePage({ onNavigate, onOpenResume }: HomePageProps) {
  const heroZoneRef = useRef<HTMLDivElement | null>(null);
  const [selectedDiscipline, setSelectedDiscipline] = useState<FilterOption>('all');

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const filteredProjects = useMemo(() => {
    if (selectedDiscipline === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.discipline === selectedDiscipline);
  }, [selectedDiscipline]);

  const filterOptions: { id: FilterOption; label: string; count: number }[] = [
    { id: 'all', label: 'All Projects', count: PROJECTS.length },
    {
      id: 'industrial-design',
      label: DISCIPLINES['industrial-design'].heading,
      count: PROJECTS.filter((p) => p.discipline === 'industrial-design').length,
    },
    {
      id: 'graphic-design',
      label: DISCIPLINES['graphic-design'].heading,
      count: PROJECTS.filter((p) => p.discipline === 'graphic-design').length,
    },
    {
      id: 'ux-ui',
      label: DISCIPLINES['ux-ui'].heading,
      count: PROJECTS.filter((p) => p.discipline === 'ux-ui').length,
    },
  ];

  const skillMeta = [
    { icon: 'view_in_ar', kicker: 'Skill 01 / Industrial & 3D', badge: 'Rhinoceros · SolidWorks · KeyShot' },
    { icon: 'draw', kicker: 'Skill 02 / Visual Systems', badge: 'Adobe Creative Suite' },
    { icon: 'touch_app', kicker: 'Skill 03 / UX & UI', badge: 'Figma Prototyping' },
    { icon: 'layers', kicker: 'Skill 04 / Fabrication', badge: '3D Printing Prototyping' },
  ];

  return (
    <>
      {/* HERO + QUOTE SHARED TEXTURE & INTERACTIVE DOTS ZONE */}
      <div
        ref={heroZoneRef}
        id="hero-dots-zone"
        className="relative w-full overflow-hidden bg-gradient-to-b from-[#E0EAF5]/70 via-white to-white border-b border-[#0D2137]/10"
      >
        <InteractiveDotsCanvas containerRef={heroZoneRef} />
        <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-[#E0EAF5]/40 blur-3xl z-0 pointer-events-none" />
        <div className="absolute bottom-24 right-10 w-80 h-80 rounded-full bg-[#FF8E2B]/10 blur-3xl z-0 pointer-events-none" />

        {/* HERO SECTION */}
        <section
          id="hero-section"
          className="w-full relative z-10 py-24 md:py-32 lg:py-40 flex items-center justify-center"
        >
          <div className="max-w-[1100px] mx-auto px-6 text-center flex flex-col items-center relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#0D2137]/15 shadow-sm mb-6">
              <span className="w-2.5 h-2.5 rounded-full bg-brandOrange animate-pulse" aria-hidden="true" />
              <span className="font-oswald uppercase tracking-widest text-xs font-semibold text-brandNavy">
                Portfolio &amp; Selected Works
              </span>
            </div>

            <h1 className="font-oswald text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tight text-brandNavy leading-[1.05] max-w-4xl text-balance">
              {HOME_CONTENT.hero.title}
            </h1>

            <h2 className="font-lato font-normal text-lg sm:text-xl md:text-2xl text-[#0D2137]/80 max-w-2xl mt-6 leading-relaxed">
              {HOME_CONTENT.hero.subtitle}
            </h2>

            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 mt-10">
              <button
                type="button"
                onClick={onOpenResume}
                className="resume-button px-8 py-3.5 text-base sm:text-lg"
              >
                {HOME_CONTENT.hero.primaryCta.label}
              </button>
              <a
                href={BRAND_ASSETS.resumeUrl}
                download="Juan-Quintero-Resume.pdf"
                className="resume-button px-7 py-3.5 text-base sm:text-lg !bg-brandNavy !text-white hover:!bg-brandOrangeAccessible hover:!border-brandOrangeAccessible gap-2"
              >
                <span className="material-symbols-outlined text-xl" aria-hidden="true">
                  download
                </span>
                <span>Download PDF</span>
              </a>
              <a
                href={HOME_CONTENT.hero.secondaryCta.href}
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('project-overview')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="resume-button px-8 py-3.5 text-base sm:text-lg hover:!bg-brandOrange hover:!border-brandOrange hover:!text-white"
              >
                {HOME_CONTENT.hero.secondaryCta.label}
              </a>
            </div>
          </div>
        </section>

        {/* SECTION: MAIN QUOTE */}
        <section
          id="about"
          className="w-full relative z-10 py-16 md:py-24 border-t border-[#0D2137]/10"
        >
          <div className="max-w-[960px] mx-auto px-6 text-center flex flex-col items-center">
            <span
              className="material-symbols-outlined text-4xl text-brandOrange mb-4 select-none opacity-80"
              aria-hidden="true"
            >
              format_quote
            </span>
            <blockquote className="font-lato italic font-light text-2xl sm:text-3xl md:text-4xl text-brandNavy leading-snug">
              {HOME_CONTENT.quote.text}
            </blockquote>
            <h3 className="font-oswald font-bold uppercase tracking-wider text-base sm:text-lg text-[#0D2137]/75 mt-6">
              — {HOME_CONTENT.quote.author}
            </h3>
          </div>
        </section>
      </div>

      {/* SECTION: SOME OF MY SKILLS */}
      <section className="w-full bg-brandBlueSoft py-20 md:py-28" id="skills">
        <div className="max-w-[1240px] mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-oswald text-3xl sm:text-5xl font-bold uppercase tracking-tight text-brandNavy">
              {HOME_CONTENT.skillsSectionTitle}
            </h2>
            <div className="w-16 h-1 bg-brandOrange mx-auto mt-4 rounded-full" />
          </div>

          <div className="flex flex-col gap-10 sm:gap-12">
            {HOME_CONTENT.skillsCards.map((skill, idx) => {
              const isReversed = idx % 2 === 1;
              const meta = skillMeta[idx] || skillMeta[0];
              return (
                <div key={skill.title} className="hability-card p-6 sm:p-10 md:p-12">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div
                      className={`lg:col-span-6 flex flex-col justify-center gap-4 ${
                        isReversed ? 'order-1 lg:order-2' : ''
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-full bg-brandBlueSoft flex items-center justify-center text-brandNavy">
                          <span className="material-symbols-outlined text-lg">{meta.icon}</span>
                        </span>
                        <span className="font-oswald uppercase font-bold text-xs tracking-widest text-brandOrangeAccessible">
                          {meta.kicker}
                        </span>
                      </div>
                      <h2 className="font-oswald text-2xl sm:text-4xl font-bold uppercase tracking-tight text-brandNavy">
                        {skill.title}
                      </h2>
                      <p className="font-lato text-base sm:text-lg text-brandNavy/80 leading-relaxed">
                        {skill.description}
                      </p>
                      <div className="pt-2">
                        <a
                          href={skill.link}
                          onClick={(e) => handleLink(e, skill.link)}
                          className="view-more-link text-base"
                        >
                          <span>View more</span>
                          <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </a>
                      </div>
                    </div>

                    <div className={`lg:col-span-6 ${isReversed ? 'order-2 lg:order-1' : ''}`}>
                      <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-brandNavy/5 border-2 border-brandNavy/20 shadow-inner group">
                        <ImageWithFallback
                          src={skill.image.src}
                          alt={skill.image.alt}
                          fallbackLabel={skill.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                        />
                        <div
                          className={`absolute bottom-3 ${
                            isReversed ? 'left-3' : 'right-3'
                          } bg-brandNavy/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-oswald uppercase tracking-wider`}
                        >
                          {meta.badge}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION: PROJECTS OVERVIEW GRID & FILTERS */}
      <section className="w-full bg-white py-20 md:py-28" id="project-overview">
        <div className="max-w-[1360px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-14">
            <div>
              <span className="font-oswald uppercase font-bold text-xs tracking-widest text-brandOrangeAccessible">
                Selected Portfolio
              </span>
              <h2 className="font-oswald text-3xl sm:text-5xl font-bold uppercase tracking-tight text-brandNavy mt-1">
                Projects Overview
              </h2>
              <div className="w-16 h-1 bg-brandOrange mt-3 rounded-full" />
            </div>

            {/* Discipline Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by discipline"
              className="flex flex-wrap items-center gap-2.5"
            >
              {filterOptions.map((option) => {
                const isActive = selectedDiscipline === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedDiscipline(option.id)}
                    className={`px-4 py-2 rounded-full font-oswald uppercase text-xs sm:text-sm tracking-wider border-2 transition-all cursor-pointer flex items-center gap-2 ${
                      isActive
                        ? 'bg-brandNavy text-white border-brandNavy shadow-sm'
                        : 'bg-white text-brandNavy border-brandNavy/25 hover:border-brandNavy'
                    }`}
                  >
                    <span>{option.label}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] tabular-nums ${
                        isActive ? 'bg-brandOrange text-brandNavy font-bold' : 'bg-brandBlueSoft text-brandNavy'
                      }`}
                    >
                      {option.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => {
              const cardImg = getCardImage(project);
              const summaryText = project.cardSummary.startsWith('TODO')
                ? project.subtitle
                : project.cardSummary;
              return (
                <a
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  onClick={(e) => handleLink(e, `/projects/${project.slug}`)}
                  className="block group cursor-pointer"
                >
                  <div className="relative w-full h-[380px] sm:h-[410px] rounded-2xl overflow-hidden border-2 border-brandNavy/15 shadow-md transition-transform duration-300 group-hover:-translate-y-2 bg-brandNavy">
                    <ImageWithFallback
                      src={cardImg.src}
                      alt={cardImg.alt}
                      fallbackLabel={project.cardTitle}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D2137]/95 via-[#0D2137]/70 to-[#0D2137]/20 flex flex-col justify-between p-7 text-white">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 font-oswald uppercase text-[11px] tracking-widest text-brandBlueSoft">
                          {project.disciplineLabel}
                        </span>
                        <span className="font-oswald text-xs uppercase tracking-wider text-white/75 tabular-nums">
                          {project.gallery.length} imgs
                        </span>
                      </div>

                      <div>
                        <span className="font-oswald uppercase text-xs tracking-widest text-[#FFA654] mb-1 font-bold block">
                          {project.cardKicker}
                        </span>
                        <h3 className="font-oswald text-2xl sm:text-3xl font-bold uppercase tracking-tight text-white mb-2">
                          {project.cardTitle}
                        </h3>
                        <p className="font-lato text-sm text-brandBlueSoft line-clamp-2 mb-4">
                          {summaryText}
                        </p>
                        <div className="flex items-center gap-2 text-brandOrange font-lato font-bold text-sm group-hover:translate-x-1 transition-transform">
                          <span>View project</span>
                          <span className="material-symbols-outlined text-base">arrow_forward</span>
                        </div>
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
