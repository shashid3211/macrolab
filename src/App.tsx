import React, { useState, useEffect } from 'react';
import { SITE_CONFIG } from './config/siteConfig';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { ProgramsPage } from './pages/ProgramsPage';
import { InstitutionsPage } from './pages/InstitutionsPage';
import { WorkshopsInternshipsPage } from './pages/WorkshopsInternshipsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { EdverseModal } from './components/modals/EdverseModal';
import { CurriculumAdvisorModal } from './components/ai/CurriculumAdvisorModal';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>('/');
  const [contactCategoryParam, setContactCategoryParam] = useState<string | undefined>(undefined);
  const [isEdverseModalOpen, setIsEdverseModalOpen] = useState(false);
  const [advisorModalTopic, setAdvisorModalTopic] = useState<string | null>(null);

  // Sync with browser history (back/forward)
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname || '/';
      setCurrentPath(path);
    };

    window.addEventListener('popstate', handlePopState);
    // Initial path detection
    const initial = window.location.pathname;
    if (initial && initial !== '/') {
      setCurrentPath(initial);
    }

    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Dynamic Title & Meta for SEO per page
  useEffect(() => {
    let title = 'MacroLab — Technology Education & Industry Enablement | Belagavi';
    let description =
      'Building the next generation of technology talent. From classroom coding with Edverse to advanced AI engineering in Belagavi, Karnataka.';

    switch (currentPath) {
      case '/institutions':
        title = 'Institutional Coding & AI Solutions — MacroLab | Edverse for Schools & Colleges';
        description =
          'Empowering schools and colleges with structured coding curricula through Edverse, technical faculty enablement (FDP), and modern AI labs in Karnataka.';
        break;
      case '/programs':
        title = 'Advanced AI Programs — MacroLab | LLM, Agentic AI, Cloud & DevOps';
        description =
          'Explore MacroLab’s 5 professional engineering tracks: LLM Engineer, Agentic AI, AI-Cloud, AI-Cloud Data, and AI-DevOps engineering in Belagavi.';
        break;
      case '/workshops-internships':
        title = 'Workshops & Industry Internships — MacroLab | Hands-On Tech Cohorts';
        description =
          'Practical on-campus bootcamps, online technical workshops, and industry-oriented software internships with real pull requests and mentors in Belagavi.';
        break;
      case '/about':
        title = 'About MacroLab — Technology Education & Industry Enablement in Belagavi';
        description =
          'MacroLab is a technology company bridging the academic gap with production-grade AI and coding education based in Belagavi, Karnataka, India.';
        break;
      case '/contact':
        title = 'Contact & Institutional Admissions — MacroLab | Belagavi, Karnataka';
        description =
          'Start a conversation with MacroLab for school/college partnerships, Edverse implementation, or advanced AI cohort training.';
        break;
      default:
        title = 'MacroLab — Technology Education & Industry Enablement | Belagavi, Karnataka';
        description =
          'From classroom coding education to advanced AI engineering, we empower institutions and individuals with practical technology capabilities.';
        break;
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
  }, [currentPath]);

  const handleNavigate = (path: string, param?: string) => {
    setCurrentPath(path);
    setContactCategoryParam(param);
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAdvisor = (topic?: string) => {
    setAdvisorModalTopic(topic || '');
  };

  const handleCloseAdvisor = () => {
    setAdvisorModalTopic(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#101426] text-white selection:bg-[#7966EF]/30 selection:text-white">
      {/* Top Bar Header */}
      <Header
        currentPath={currentPath}
        onNavigate={handleNavigate}
        onOpenEdverseModal={() => setIsEdverseModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentPath === '/' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenEdverseModal={() => setIsEdverseModalOpen(true)}
            onOpenAdvisorModal={handleOpenAdvisor}
          />
        )}
        {currentPath === '/institutions' && (
          <InstitutionsPage
            onNavigate={handleNavigate}
            onOpenEdverseModal={() => setIsEdverseModalOpen(true)}
            onOpenAdvisorModal={handleOpenAdvisor}
          />
        )}
        {currentPath === '/programs' && (
          <ProgramsPage
            onNavigate={handleNavigate}
            onOpenAdvisorModal={handleOpenAdvisor}
          />
        )}
        {currentPath === '/workshops-internships' && (
          <WorkshopsInternshipsPage onNavigate={handleNavigate} />
        )}
        {currentPath === '/about' && (
          <AboutPage
            onNavigate={handleNavigate}
            onOpenEdverseModal={() => setIsEdverseModalOpen(true)}
          />
        )}
        {currentPath === '/contact' && (
          <ContactPage initialCategory={contactCategoryParam} />
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenEdverseModal={() => setIsEdverseModalOpen(true)}
      />

      {/* Edverse Modal Dialog */}
      <EdverseModal
        isOpen={isEdverseModalOpen}
        onClose={() => setIsEdverseModalOpen(false)}
        onNavigateContact={() => handleNavigate('/contact', 'Edverse')}
      />

      {/* High-Thinking AI Curriculum Advisor Modal */}
      <CurriculumAdvisorModal
        isOpen={advisorModalTopic !== null}
        onClose={handleCloseAdvisor}
        initialTopic={advisorModalTopic || undefined}
      />
    </div>
  );
}
