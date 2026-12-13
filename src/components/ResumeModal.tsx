import { useEffect } from 'react';
import {
  ABOUT_CONTENT,
  ABOUT_SKILLS,
  BRAND_ASSETS,
  CONTACT_INFO,
  PROJECTS,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export function ResumeModal({ isOpen, onClose, onNavigate }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const highlightedProjects = PROJECTS.filter((p) =>
    ['newprint', 'cira', 'proyecformas'].includes(p.slug),
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-[100] bg-brandNavy/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-white border-[3px] border-brandNavy rounded-3xl shadow-2xl p-6 sm:p-10 my-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-brandNavy/15">
          <div>
            <span className="font-oswald uppercase text-xs font-bold tracking-widest text-brandOrangeAccessible">
              Curriculum Vitae · {CONTACT_INFO.location}
            </span>
            <h2
              id="resume-modal-title"
              className="font-oswald text-3xl sm:text-4xl font-bold uppercase tracking-tight text-brandNavy mt-1"
            >
              Juan Quintero
            </h2>
            <p className="font-lato text-sm sm:text-base font-bold text-brandNavy/75 mt-1">
              Product, Visual &amp; UX/UI Designer
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="w-10 h-10 rounded-full border-2 border-brandNavy text-brandNavy hover:bg-brandNavy hover:text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        <div className="py-6 space-y-6 font-lato text-sm sm:text-base text-brandNavy/85 leading-relaxed">
          <div>
            <h3 className="font-oswald uppercase text-lg font-bold text-brandNavy mb-2">
              Profile Summary
            </h3>
            <p>{ABOUT_CONTENT.bio}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-brandBlueSoft/50 border-2 border-brandNavy/15 p-5">
              <h4 className="font-oswald uppercase text-base font-bold text-brandNavy mb-2">
                Selected Work Highlights
              </h4>
              <ul className="space-y-2 text-sm">
                {highlightedProjects.map((project) => (
                  <li key={project.slug}>
                    <strong className="text-brandNavy">{project.cardTitle}:</strong>{' '}
                    {project.subtitle} ({project.skills.slice(0, 4).join(', ')})
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-brandBlueSoft/50 border-2 border-brandNavy/15 p-5">
              <h4 className="font-oswald uppercase text-base font-bold text-brandNavy mb-2">
                Languages &amp; Soft Skills
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <strong className="text-brandNavy">Languages:</strong>{' '}
                  {ABOUT_SKILLS.languages.map((l) => `${l.name} (${l.level})`).join(', ')}.
                </li>
                <li>
                  <strong className="text-brandNavy">Soft Skills:</strong>{' '}
                  {ABOUT_SKILLS.soft.map((s) => s.title).join(', ')}.
                </li>
                <li>
                  <strong className="text-brandNavy">Contact:</strong> {CONTACT_INFO.email}
                </li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="font-oswald uppercase text-lg font-bold text-brandNavy mb-3">
              Technical Toolkit
            </h3>
            <div className="flex flex-wrap gap-2">
              {ABOUT_SKILLS.digital.map((skill) => (
                <span key={skill} className="skill-pill">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-brandNavy/15 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={BRAND_ASSETS.resumeUrl}
              download="Juan-Quintero-Resume.pdf"
              className="resume-button px-6 py-2.5 text-xs sm:text-sm !bg-brandNavy !text-white hover:!bg-brandOrange hover:!border-brandOrange gap-2"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                download
              </span>
              <span>Download Resume (PDF)</span>
            </a>
            <a
              href={BRAND_ASSETS.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="resume-button px-5 py-2.5 text-xs sm:text-sm gap-1.5"
            >
              <span>Open PDF</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                open_in_new
              </span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="resume-button px-5 py-2.5 text-xs sm:text-sm"
            >
              Print Summary
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate('/about#contact');
            }}
            className="view-more-link text-sm cursor-pointer"
          >
            <span>Go to Contact Form</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
}
