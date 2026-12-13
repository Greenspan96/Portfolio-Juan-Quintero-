/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Header, type ActiveNavSection } from './components/Header';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { DisciplinePage } from './pages/DisciplinePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { getProjectBySlug } from './data/portfolioData';

function normalizePath(rawPath: string): string {
  if (!rawPath || rawPath === '/') return '/';
  const withoutTrailing = rawPath.replace(/\/+$/, '');
  return withoutTrailing || '/';
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    normalizePath(typeof window !== 'undefined' ? window.location.pathname : '/'),
  );
  const [resumeOpen, setResumeOpen] = useState(false);

  const navigate = useCallback((target: string) => {
    const [rawPath, hash] = target.split('#');
    const nextPath = normalizePath(rawPath || '/');

    if (typeof window !== 'undefined') {
      const fullUrl = hash ? `${nextPath}#${hash}` : nextPath;
      if (window.location.pathname !== nextPath || window.location.hash !== (hash ? `#${hash}` : '')) {
        window.history.pushState({}, '', fullUrl);
      }
    }

    setPathname(nextPath);

    if (hash) {
      window.setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Determine active route & nav state
  let activeSection: ActiveNavSection = 'none';
  let pageTitle = 'Juan Quintero - Product Designer';
  let showProjectsFooterLink = false;
  let footerTopMargin = false;
  let content: React.ReactNode;

  if (pathname === '/' || pathname === '/index.html') {
    activeSection = 'home';
    showProjectsFooterLink = true;
    footerTopMargin = true;
    content = (
      <HomePage onNavigate={navigate} onOpenResume={() => setResumeOpen(true)} />
    );
  } else if (pathname === '/about') {
    activeSection = 'about';
    pageTitle = 'Juan Quintero - About Me & Contact';
    content = <AboutPage onNavigate={navigate} />;
  } else if (pathname === '/industrial-design') {
    activeSection = 'industrial';
    pageTitle = 'Juan Quintero - Industrial & Product Design';
    content = <DisciplinePage discipline="industrial-design" onNavigate={navigate} />;
  } else if (pathname === '/graphic-design') {
    activeSection = 'graphic';
    pageTitle = 'Juan Quintero - Graphic Design';
    content = <DisciplinePage discipline="graphic-design" onNavigate={navigate} />;
  } else if (pathname === '/ux-ui') {
    activeSection = 'uxui';
    pageTitle = 'Juan Quintero - UX/UI & Service Design';
    content = <DisciplinePage discipline="ux-ui" onNavigate={navigate} />;
  } else if (pathname.startsWith('/projects/')) {
    const slug = pathname.replace('/projects/', '').trim();
    const project = getProjectBySlug(slug);
    if (project) {
      activeSection =
        project.discipline === 'industrial-design'
          ? 'industrial'
          : project.discipline === 'graphic-design'
            ? 'graphic'
            : 'uxui';
      pageTitle = `${project.title} | Juan Quintero`;
      footerTopMargin = true;
      content = <ProjectDetailPage project={project} onNavigate={navigate} />;
    } else {
      pageTitle = '404 - Page Not Found | Juan Quintero';
      content = <NotFoundPage onNavigate={navigate} />;
    }
  } else {
    pageTitle = '404 - Page Not Found | Juan Quintero';
    content = <NotFoundPage onNavigate={navigate} />;
  }

  useEffect(() => {
    document.title = pageTitle;
  }, [pageTitle]);

  return (
    <div className="bg-white text-brandNavy flex flex-col min-h-screen">
      <Header activeSection={activeSection} onNavigate={navigate} />
      <main className="w-full flex-grow pt-20 flex flex-col">
        {content}
      </main>
      <Footer
        activeSection={activeSection}
        onNavigate={navigate}
        showProjectsLink={showProjectsFooterLink}
        topMargin={footerTopMargin}
      />
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onNavigate={navigate}
      />
    </div>
  );
}
