import { useEffect, useRef, useState } from 'react';
import { InteractiveDotsCanvas } from '../components/InteractiveDotsCanvas';
import { ImageWithFallback } from '../components/ImageWithFallback';
import type { ProjectCaseStudy } from '../data/portfolioData';

interface ProjectDetailPageProps {
  project: ProjectCaseStudy;
  onNavigate: (path: string) => void;
}

export function ProjectDetailPage({ project, onNavigate }: ProjectDetailPageProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Reset gallery index whenever project changes
  useEffect(() => {
    setCurrentIndex(0);
    setLightboxOpen(false);
  }, [project.slug]);

  // Keyboard navigation for gallery / lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => (prev - 1 + project.gallery.length) % project.gallery.length);
      } else if (e.key === 'ArrowRight') {
        setCurrentIndex((prev) => (prev + 1) % project.gallery.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, project.gallery.length]);

  const currentImage = project.gallery[currentIndex] || project.gallery[0];
  const backPath = `/${project.discipline}`;

  const goPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + project.gallery.length) % project.gallery.length);
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % project.gallery.length);
  };

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const thumbGridClass =
    project.gallery.length >= 6
      ? 'grid-cols-3 sm:grid-cols-4 md:grid-cols-6 max-w-4xl'
      : project.gallery.length === 5
        ? 'grid-cols-5 max-w-3xl'
        : project.gallery.length === 4
          ? 'grid-cols-4 max-w-2xl'
          : 'grid-cols-3 max-w-xl';

  const hasClient = project.client && !project.client.startsWith('TODO');
  const hasDate = project.date && !project.date.startsWith('TODO');

  return (
    <>
      <section
        ref={heroRef}
        id="hero-section"
        className="w-full relative overflow-hidden bg-gradient-to-b from-[#E0EAF5]/65 via-white to-white py-12 md:py-16"
      >
        <InteractiveDotsCanvas containerRef={heroRef} />
        <div className="absolute top-12 left-10 w-64 h-64 rounded-full bg-[#E0EAF5]/40 blur-3xl z-0 pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-[#FF8E2B]/10 blur-3xl z-0 pointer-events-none" />

        <div className="max-w-[1160px] mx-auto px-6 lg:px-10 relative z-10">
          {/* Top Bar */}
          <div className="mb-8 flex items-center justify-between">
            <a
              href={backPath}
              onClick={(e) => handleLink(e, backPath)}
              className="back-to-top text-xs uppercase tracking-wider bg-white/85 backdrop-blur-sm"
            >
              <span>← Back</span>
            </a>
            <span className="font-oswald uppercase text-xs tracking-widest text-brandNavy/80 hidden sm:inline-block">
              {project.breadcrumbLabel}
            </span>
          </div>

          {/* Centered Editorial Title Block */}
          <div className="text-center max-w-3xl mx-auto mb-10 flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brandBlueSoft border border-[#0D2137]/15 mb-4">
              <span className="w-2 h-2 rounded-full bg-brandOrange" aria-hidden="true" />
              <span className="font-oswald uppercase tracking-widest text-xs font-semibold text-brandNavy">
                {project.disciplineLabel}
              </span>
            </div>
            <h1 className="font-oswald text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight text-brandNavy leading-tight text-balance">
              {project.title}
            </h1>
            <p className="font-lato text-lg sm:text-xl font-bold text-brandOrangeAccessible mt-2">
              {project.subtitle}
            </p>
            {(hasClient || hasDate) && (
              <div className="flex flex-wrap items-center justify-center gap-2 mt-3 text-xs font-oswald uppercase tracking-wider text-brandNavy/75">
                {hasClient && (
                  <span className="px-3 py-1 rounded-full bg-white border border-brandNavy/15">
                    Client: {project.client}
                  </span>
                )}
                {hasDate && (
                  <span className="px-3 py-1 rounded-full bg-white border border-brandNavy/15">
                    Date: {project.date}
                  </span>
                )}
              </div>
            )}
            <div className="w-16 h-1 bg-brandOrange rounded-full mt-5" />
          </div>

          {/* Full-Width Widescreen Gallery Stage */}
          <div className="mb-10 flex flex-col gap-4">
            <div className="relative w-full aspect-[16/8.5] rounded-3xl overflow-hidden bg-brandNavy/5 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 ease-out group">
              <ImageWithFallback
                src={currentImage.src}
                alt={currentImage.alt}
                fallbackLabel={project.title}
                onClick={() => setLightboxOpen(true)}
                className="w-full h-full object-cover cursor-zoom-in transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <button
                type="button"
                aria-label="Previous image"
                onClick={goPrev}
                className="carousel-arrow-btn absolute left-5 top-1/2 -translate-y-1/2"
              >
                ❮
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={goNext}
                className="carousel-arrow-btn absolute right-5 top-1/2 -translate-y-1/2"
              >
                ❯
              </button>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Open enlarged image view"
                className="absolute bottom-4 right-4 bg-brandNavy/85 group-hover:bg-brandOrange transition-colors duration-300 backdrop-blur-sm text-white px-3.5 py-1.5 rounded-full text-xs font-oswald uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">zoom_in</span>
                <span className="tabular-nums">
                  {currentIndex + 1} / {project.gallery.length}
                </span>
              </button>
            </div>

            {/* Centered Thumbnail Strip */}
            <div className={`grid gap-3 sm:gap-4 mx-auto w-full ${thumbGridClass}`}>
              {project.gallery.map((img, idx) => (
                <button
                  key={`${project.slug}-thumb-${idx}`}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`View image ${idx + 1} of ${project.gallery.length}`}
                  className={`thumb-item aspect-[16/10] ${idx === currentIndex ? 'active' : ''}`}
                >
                  <ImageWithFallback
                    src={img.src}
                    alt={img.alt}
                    fallbackLabel={`${project.cardTitle} ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* 2-Column Narrative + Skills Split Below Gallery */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 bg-white/95 backdrop-blur-sm border-[3px] border-brandNavy rounded-3xl p-8 sm:p-10 shadow-sm flex flex-col justify-center">
              <div className="font-lato text-base sm:text-lg text-brandNavy/85 leading-relaxed space-y-4">
                {project.narrative.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white/95 backdrop-blur-sm border-[3px] border-brandNavy rounded-3xl p-8 sm:p-10 shadow-sm flex flex-col justify-center">
              <h2 className="font-oswald text-xl sm:text-2xl font-bold uppercase tracking-tight text-brandNavy mb-5">
                Skills &amp; Tools Used
              </h2>
              <ul className="flex flex-wrap gap-2.5">
                {project.skills.map((skill) => (
                  <li key={skill} className="skill-pill">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} image viewer`}
          className="fixed inset-0 z-[100] bg-brandNavy/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/15 text-white hover:bg-brandOrange flex items-center justify-center text-2xl transition cursor-pointer"
          >
            ×
          </button>
          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            className="carousel-arrow-btn absolute left-4 sm:left-8 top-1/2 -translate-y-1/2"
          >
            ❮
          </button>
          <div
            className="max-w-full max-h-[85vh] flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <ImageWithFallback
              src={currentImage.src}
              alt={currentImage.alt}
              fallbackLabel={project.title}
              className="max-w-full max-h-[78vh] rounded-2xl border-2 border-white/20 shadow-2xl object-contain"
            />
            <p className="font-lato text-xs sm:text-sm text-brandBlueSoft/90 text-center max-w-xl">
              {currentImage.alt} · {currentIndex + 1} / {project.gallery.length}
            </p>
          </div>
          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            className="carousel-arrow-btn absolute right-4 sm:right-8 top-1/2 -translate-y-1/2"
          >
            ❯
          </button>
        </div>
      )}
    </>
  );
}
