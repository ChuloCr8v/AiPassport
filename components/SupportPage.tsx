import React, { useState } from 'react';
import FAQ from './FAQ';
import ContactForm from './ContactForm';
import Guides from './Guides';
import { HelpCircle, Mail, BookOpen, ArrowLeft } from 'lucide-react';

type SupportSection = 'faq' | 'contact' | 'guides';

interface SupportPageProps {
  onBack: () => void;
}

const SupportPage: React.FC<SupportPageProps> = ({ onBack }) => {
  const [activeSection, setActiveSection] = useState<SupportSection>('faq');

  const sections = {
    faq: { icon: HelpCircle, label: 'FAQ', component: <FAQ /> },
    contact: { icon: Mail, label: 'Contact Us', component: <ContactForm /> },
    guides: { icon: BookOpen, label: 'Guides', component: <Guides /> },
  };

  const ActiveComponent = sections[activeSection].component;

  return (
    <div className="w-full max-w-5xl mx-auto animate-fade-in p-4">
      <button onClick={onBack} className="flex items-center gap-2 text-sm text-light-fg-muted dark:text-retro-fg-muted hover:text-light-primary dark:hover:text-retro-cyan transition-colors mb-6">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </button>

      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-light-fg dark:text-retro-fg dark:text-shadow-[0_0_8px_#ff00f1]">
          Help & Support
        </h1>
        <p className="mt-2 max-w-2xl mx-auto text-light-fg-muted dark:text-retro-fg-muted">
          Find answers, get in touch, or learn more about getting the perfect photo.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Navigation */}
        <aside className="md:w-1/4">
          <nav className="flex flex-col gap-2 sticky top-8">
            {Object.entries(sections).map(([key, { icon: Icon, label }]) => (
              <button
                key={key}
                onClick={() => setActiveSection(key as SupportSection)}
                className={`flex items-center gap-3 p-3 rounded-lg text-left font-semibold transition-colors w-full
                  ${activeSection === key
                    ? 'bg-light-primary/10 dark:bg-retro-cyan/10 text-light-primary dark:text-retro-cyan'
                    : 'hover:bg-light-panel dark:hover:bg-retro-panel'
                  }`}
              >
                <Icon className="w-5 h-5" />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <main className="md:w-3/4 bg-light-panel dark:bg-retro-panel border-2 border-light-border dark:border-retro-border rounded-lg p-6 md:p-8">
          {ActiveComponent}
        </main>
      </div>
    </div>
  );
};

export default SupportPage;
