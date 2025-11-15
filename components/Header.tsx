import React, { useState, useEffect, useRef } from 'react';
import { Aperture, Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { AppStep } from '../types';

interface HeaderProps {
    onGoHome: () => void;
    onCreatePhoto: () => void;
    onSupportClick: () => void;
    step: AppStep;
    theme: 'light' | 'dark';
    setTheme: (theme: 'light' | 'dark') => void;
}

const Header: React.FC<HeaderProps> = ({ onGoHome, onCreatePhoto, onSupportClick, step, theme, setTheme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);

  // Dynamic header visibility on scroll
  useEffect(() => {
    const controlHeader = () => {
      // If mobile menu is open, the header should always be visible
      if (isMenuOpen) {
        setIsVisible(true);
        return;
      }
      
      const currentScrollY = window.scrollY;

      // Always show if at the very top.
      if (currentScrollY < 10) {
        setIsVisible(true);
        lastScrollY.current = currentScrollY;
        return;
      }
      
      // Hide on scroll down, show on scroll up.
      if (currentScrollY > lastScrollY.current) {
        setIsVisible(false); // Scrolling down
      } else {
        setIsVisible(true); // Scrolling up
      }

      lastScrollY.current = currentScrollY;
    };
    
    window.addEventListener('scroll', controlHeader);
    return () => {
      window.removeEventListener('scroll', controlHeader);
    };
  }, [isMenuOpen]); // Re-run effect if menu state changes

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);
  
  const handleNavLinkClick = (sectionId: string) => {
    setIsMenuOpen(false);
    if (step !== 'LANDING') {
      onGoHome();
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  const handleActionClick = (action: () => void) => {
    setIsMenuOpen(false);
    action();
  }

  const NavLinks: React.FC<{mobile?: boolean}> = ({ mobile }) => {
    const linkClasses = `font-semibold text-light-fg-muted dark:text-retro-fg-muted hover:text-light-primary dark:hover:text-retro-cyan dark:hover:drop-shadow-[0_0_5px_#00f5f5] transition-all ${mobile ? 'text-2xl' : ''}`;
    return (
        <>
            <button onClick={() => handleNavLinkClick('features')} className={linkClasses}>Features</button>
            <button onClick={() => handleNavLinkClick('use-cases')} className={linkClasses}>Use Cases</button>
            <button onClick={() => handleNavLinkClick('pricing')} className={linkClasses}>Pricing</button>
            <button onClick={() => handleActionClick(onSupportClick)} className={linkClasses}>Support</button>
        </>
    );
  };
  
  const headerClasses = `
    sticky top-0 z-50 w-full transition-all duration-300
    ${isVisible ? 'translate-y-0' : '-translate-y-full'}
    ${isMenuOpen
      ? 'bg-light-bg dark:bg-retro-bg'
      : 'bg-light-bg/80 dark:bg-retro-bg/80 backdrop-blur-sm'
    }
  `.trim().replace(/\s+/g, ' ');

  return (
    <>
      <header className={headerClasses}>
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button onClick={() => handleActionClick(onGoHome)} className="flex items-center gap-2 text-light-fg dark:text-retro-fg group">
                <Aperture className="w-8 h-8 text-light-primary dark:text-retro-cyan transition-transform group-hover:rotate-12 dark:drop-shadow-[0_0_5px_#00f5f5]" />
                <span className="text-xl font-bold hidden sm:block tracking-widest dark:text-shadow-[0_0_5px_#00f5f5]">Cleverpass360</span>
            </button>
            
            <nav className="hidden lg:flex items-center gap-6">
                <NavLinks />
            </nav>

            <div className="flex items-center gap-2">
                <ThemeToggle theme={theme} setTheme={setTheme} />
                <button onClick={() => handleActionClick(onCreatePhoto)} className="px-5 py-2 bg-light-primary dark:bg-retro-pink text-white dark:text-retro-bg font-bold hover:opacity-90 dark:hover:bg-retro-cyan transition-all duration-300 rounded-lg dark:shadow-[4px_4px_0px_#00f5f5] dark:text-shadow-[1px_1px_2px_rgba(0,0,0,0.5)] hidden sm:block">
                    Create Photo
                </button>
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="lg:hidden p-2 rounded-lg text-light-fg-muted dark:text-retro-fg-muted hover:bg-light-border/50 dark:hover:bg-retro-panel"
                  aria-label="Toggle menu"
                  aria-expanded={isMenuOpen}
                >
                  {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>
          </div>
        </div>
      </header>
      
      {/* Mobile Menu */}
      <div className={`lg:hidden fixed inset-0 bg-light-bg dark:bg-retro-bg z-40 transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          <nav className="flex flex-col items-center justify-center h-full gap-8 text-xl">
             <NavLinks mobile />
              <button onClick={() => handleActionClick(onCreatePhoto)} className="px-6 py-3 bg-light-primary dark:bg-retro-pink text-white dark:text-retro-bg font-bold hover:opacity-90 dark:hover:bg-retro-cyan transition-all duration-300 rounded-lg dark:shadow-[4px_4px_0px_#00f5f5] dark:text-shadow-[1px_1px_2px_rgba(0,0,0,0.5)]">
                Create New Photo
              </button>
          </nav>
      </div>
    </>
  );
};

export default Header;