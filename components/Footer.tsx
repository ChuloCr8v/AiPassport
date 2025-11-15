import React from 'react';

interface FooterProps {
  onSupportClick: () => void;
}

const Footer: React.FC<FooterProps> = ({ onSupportClick }) => {
  return (
    <footer className="w-full bg-light-panel dark:bg-retro-panel border-t-2 border-light-border dark:border-retro-border">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-light-fg-muted dark:text-retro-fg-muted text-center sm:text-left">
              &copy; {new Date().getFullYear()} Cleverpass360. All Systems Operational.
            </p>
            <div className="flex items-center gap-6">
                <a href="#" className="text-sm text-light-fg-muted dark:text-retro-fg-muted hover:text-light-primary dark:hover:text-retro-cyan transition-colors">Privacy</a>
                <a href="#" className="text-sm text-light-fg-muted dark:text-retro-fg-muted hover:text-light-primary dark:hover:text-retro-cyan transition-colors">Terms</a>
                <button onClick={onSupportClick} className="text-sm text-light-fg-muted dark:text-retro-fg-muted hover:text-light-primary dark:hover:text-retro-cyan transition-colors">Support</button>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;