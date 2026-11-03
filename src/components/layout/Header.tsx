import React, { useState } from 'react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { MacroLabLogo } from '../ui/MacroLabLogo';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenEdverseModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  onNavigate,
  onOpenEdverseModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    onNavigate(href);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#101426]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Official Brand Logo & Wordmark */}
        <button
          onClick={() => handleNavClick('/')}
          className="flex items-center text-left hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          aria-label="MacroLab Home"
        >
          <MacroLabLogo variant="header" iconSize="md" />
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#A8AFC2]">
          <button
            onClick={() => handleNavClick('/')}
            className={`transition-colors whitespace-nowrap shrink-0 py-1 hover:text-white ${
              currentPath === '/' ? 'text-white font-semibold' : ''
            }`}
          >
            Home
          </button>
          <button
            onClick={() => handleNavClick('/institutions')}
            className={`transition-colors whitespace-nowrap shrink-0 py-1 hover:text-white ${
              currentPath === '/institutions' ? 'text-white font-semibold' : ''
            }`}
          >
            For Institutions
          </button>
          <button
            onClick={() => handleNavClick('/programs')}
            className={`transition-colors whitespace-nowrap shrink-0 py-1 hover:text-white ${
              currentPath === '/programs' ? 'text-white font-semibold' : ''
            }`}
          >
            Programs
          </button>
          <button
            onClick={() => handleNavClick('/workshops-internships')}
            className={`transition-colors whitespace-nowrap shrink-0 py-1 hover:text-white ${
              currentPath === '/workshops-internships' ? 'text-white font-semibold' : ''
            }`}
          >
            Workshops & Internships
          </button>
          <button
            onClick={() => handleNavClick('/about')}
            className={`transition-colors whitespace-nowrap shrink-0 py-1 hover:text-white ${
              currentPath === '/about' ? 'text-white font-semibold' : ''
            }`}
          >
            About
          </button>
          <button
            onClick={() => handleNavClick('/contact')}
            className={`transition-colors whitespace-nowrap shrink-0 py-1 hover:text-white ${
              currentPath === '/contact' ? 'text-white font-semibold' : ''
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <button
            onClick={() => handleNavClick('/contact')}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#7966EF] hover:bg-[#6853e6] active:scale-[0.98] rounded-lg transition-all shadow-sm shadow-[#7966EF]/25 whitespace-nowrap shrink-0"
          >
            Start a Conversation
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-[#A8AFC2] hover:text-white rounded-lg focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-18 bg-[#101426] border-b border-white/10 px-6 py-6 space-y-4 shadow-2xl">
          <div className="flex flex-col space-y-3 font-medium text-base text-[#A8AFC2]">
            <button
              onClick={() => handleNavClick('/')}
              className={`text-left py-2 hover:text-white ${
                currentPath === '/' ? 'text-white font-semibold' : ''
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('/institutions')}
              className={`text-left py-2 hover:text-white ${
                currentPath === '/institutions' ? 'text-white font-semibold' : ''
              }`}
            >
              For Institutions
            </button>
            <button
              onClick={() => handleNavClick('/programs')}
              className={`text-left py-2 hover:text-white ${
                currentPath === '/programs' ? 'text-white font-semibold' : ''
              }`}
            >
              Programs
            </button>
            <button
              onClick={() => handleNavClick('/workshops-internships')}
              className={`text-left py-2 hover:text-white ${
                currentPath === '/workshops-internships' ? 'text-white font-semibold' : ''
              }`}
            >
              Workshops & Internships
            </button>
            <button
              onClick={() => handleNavClick('/about')}
              className={`text-left py-2 hover:text-white ${
                currentPath === '/about' ? 'text-white font-semibold' : ''
              }`}
            >
              About
            </button>
            <button
              onClick={() => handleNavClick('/contact')}
              className={`text-left py-2 hover:text-white ${
                currentPath === '/contact' ? 'text-white font-semibold' : ''
              }`}
            >
              Contact
            </button>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEdverseModal();
              }}
              className="w-full py-2.5 px-4 text-xs font-semibold text-[#34B8D4] border border-[#34B8D4]/30 rounded-lg text-center flex items-center justify-center gap-1.5"
            >
              <span>Explore Edverse</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => handleNavClick('/contact')}
              className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-[#7966EF] rounded-lg text-center"
            >
              Start a Conversation
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
