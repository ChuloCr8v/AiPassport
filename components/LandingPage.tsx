import React from 'react';
import { Eye, Shirt, Image as ImageIcon, Plane, Briefcase, Users, CheckCircle } from 'lucide-react';
import { useScrollAnimation } from '../utils/useScrollAnimation';

interface LandingPageProps {
  onGetStarted: () => void;
}

// Local helper components for cleaner structure
const Section: React.FC<{id: string, children: React.ReactNode, className?: string}> = ({ id, children, className = '' }) => {
  const ref = useScrollAnimation<HTMLElement>();
  return (
    <section ref={ref} id={id} className={`py-16 md:py-24 scroll-animate ${className}`}>
      <div className="w-full max-w-6xl mx-auto">
        {children}
      </div>
    </section>
  );
}

const Pill: React.FC<{children: React.ReactNode}> = ({children}) => (
    <div className="inline-flex items-center gap-2 px-4 py-1 text-sm font-bold uppercase tracking-widest text-light-primary dark:text-retro-cyan bg-light-primary/10 dark:bg-retro-cyan/10 border border-light-primary/50 dark:border-retro-cyan rounded-full">
        {children}
    </div>
);

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  const heroRef = useScrollAnimation<HTMLElement>();
  const heroImageRef = useScrollAnimation<HTMLDivElement>();

  return (
    <div className="text-center animate-fade-in">
      {/* Hero Section */}
      <section ref={heroRef} className="pt-12 md:pt-20 text-center scroll-animate">
        <Pill>AI-Powered ID Photos</Pill>
        <h1 className="text-4xl md:text-6xl font-extrabold text-light-fg dark:text-retro-fg mt-4 mb-6 dark:text-shadow-[0_0_15px_#ff00f1,0_0_5px_#ff00f1]">
          Get Government-Compliant <br /> Passport Photos in Seconds
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-light-fg-muted dark:text-retro-fg-muted mb-8">
          Skip the photo booth. Upload a photo, and our AI will create a perfect passport, visa, or ID picture that meets all official requirements. It's fast, easy, and compliant.
        </p>
        <div className="flex justify-center items-center gap-4">
            <button
              onClick={onGetStarted}
              className="px-6 py-3 bg-light-primary dark:bg-retro-pink text-white dark:text-retro-bg font-bold hover:opacity-90 dark:hover:bg-retro-cyan transition-all duration-300 rounded-lg dark:shadow-[4px_4px_0px_#00f5f5] dark:text-shadow-[1px_1px_2px_rgba(0,0,0,0.5)]"
            >
              Create Your Photo Now
            </button>
            <a href="#features"
              className="px-6 py-3 font-semibold border-2 border-light-border dark:border-retro-border hover:border-light-primary dark:hover:border-retro-cyan dark:hover:text-retro-cyan transition-all rounded-lg"
            >
              See Features
            </a>
        </div>

        <div ref={heroImageRef} className="mt-16 max-w-4xl mx-auto bg-light-panel dark:bg-retro-panel p-2 border-2 border-light-border dark:border-retro-border rounded-lg scroll-animate" style={{transitionDelay: '200ms'}}>
            <div className="bg-light-bg dark:bg-retro-bg p-4 rounded-md">
                <div className="grid grid-cols-2 gap-4">
                    <div className="text-left">
                        <p className="font-bold mb-2 text-light-fg dark:text-retro-fg uppercase tracking-widest">Before</p>
                        <div className="aspect-[3/4] bg-light-border dark:bg-retro-border flex items-center justify-center text-light-fg-muted dark:text-retro-fg-muted rounded-md">Casual Photo</div>
                    </div>
                    <div className="text-left">
                        <p className="font-bold mb-2 text-light-secondary dark:text-retro-cyan uppercase tracking-widest dark:text-shadow-[0_0_4px_#00f5f5]">After</p>
                        <div className="aspect-[3/4] bg-light-secondary/10 dark:bg-retro-cyan/10 flex items-center justify-center text-light-secondary dark:text-retro-cyan border-2 border-dashed border-light-secondary/50 dark:border-retro-cyan/50 rounded-md">Compliant Photo</div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Features Section */}
      <Section id="features">
        <div className="text-center">
            <Pill>Features</Pill>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 dark:text-shadow-[0_0_8px_#00f5f5]">Perfect Photos, Powered by AI</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8 mt-12 text-left">
            <div className="bg-light-panel dark:bg-retro-panel p-6 border-2 border-light-border dark:border-retro-border rounded-lg">
                <Eye className="w-8 h-8 mb-4 text-light-primary dark:text-retro-cyan dark:drop-shadow-[0_0_5px_#00f5f5]" />
                <h3 className="text-lg font-bold mb-2">AI Gaze Correction</h3>
                <p className="text-light-fg-muted dark:text-retro-fg-muted">Look straight ahead, even if you weren't. Our AI corrects your gaze to meet strict photo rules.</p>
            </div>
            <div className="bg-light-panel dark:bg-retro-panel p-6 border-2 border-light-border dark:border-retro-border rounded-lg">
                <Shirt className="w-8 h-8 mb-4 text-light-primary dark:text-retro-cyan dark:drop-shadow-[0_0_5px_#00f5f5]"/>
                <h3 className="text-lg font-bold mb-2">Virtual Wardrobe</h3>
                <p className="text-light-fg-muted dark:text-retro-fg-muted">Instantly wear professional attire. Choose from suits, collared shirts, and more.</p>
            </div>
            <div className="bg-light-panel dark:bg-retro-panel p-6 border-2 border-light-border dark:border-retro-border rounded-lg">
                <ImageIcon className="w-8 h-8 mb-4 text-light-primary dark:text-retro-cyan dark:drop-shadow-[0_0_5px_#00f5f5]"/>
                <h3 className="text-lg font-bold mb-2">Perfect Backgrounds</h3>
                <p className="text-light-fg-muted dark:text-retro-fg-muted">Get a compliant white, off-white, or light blue background automatically. No need for a blank wall.</p>
            </div>
        </div>
      </Section>

      {/* Use Cases Section */}
      <Section id="use-cases">
        <div className="text-center">
            <Pill>Use Cases</Pill>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 dark:text-shadow-[0_0_8px_#ff00f1]">For Everyone Who Needs an Official Photo</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 text-left">
            <div className="p-8 bg-light-panel dark:bg-retro-panel border-2 border-light-border dark:border-retro-border rounded-lg">
                <div className="w-12 h-12 flex items-center justify-center bg-light-primary/10 dark:bg-retro-cyan/10 text-light-primary dark:text-retro-cyan mb-4 rounded-lg"><Plane /></div>
                <h3 className="text-xl font-bold mb-2">Travelers</h3>
                <p className="text-light-fg-muted dark:text-retro-fg-muted">Get compliant photos for visa and passport applications from home.</p>
            </div>
            <div className="p-8 bg-light-panel dark:bg-retro-panel border-2 border-light-border dark:border-retro-border rounded-lg">
                <div className="w-12 h-12 flex items-center justify-center bg-light-primary/10 dark:bg-retro-cyan/10 text-light-primary dark:text-retro-cyan mb-4 rounded-lg"><Briefcase /></div>
                <h3 className="text-xl font-bold mb-2">Professionals</h3>
                <p className="text-light-fg-muted dark:text-retro-fg-muted">Create a professional headshot for corporate profiles or ID cards in minutes.</p>
            </div>
            <div className="p-8 bg-light-panel dark:bg-retro-panel border-2 border-light-border dark:border-retro-border rounded-lg">
                <div className="w-12 h-12 flex items-center justify-center bg-light-primary/10 dark:bg-retro-cyan/10 text-light-primary dark:text-retro-cyan mb-4 rounded-lg"><Users /></div>
                <h3 className="text-xl font-bold mb-2">Families</h3>
                <p className="text-light-fg-muted dark:text-retro-fg-muted">Quickly get passport photos for your kids without the stress of a photo booth.</p>
            </div>
        </div>
      </Section>

       {/* Pricing Section */}
       <Section id="pricing">
         <div className="text-center">
            <Pill>Pricing</Pill>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 dark:text-shadow-[0_0_8px_#00f5f5]">Simple, Transparent Pricing</h2>
            <p className="mt-2 max-w-2xl mx-auto text-light-fg-muted dark:text-retro-fg-muted">
                Choose the plan that's right for you. Get started for free.
            </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch mt-12">
            {/* Card 1: Starter */}
            <div className="bg-light-panel dark:bg-retro-panel p-8 border-2 border-light-border dark:border-retro-border text-left h-full flex flex-col rounded-lg">
                <h3 className="text-xl font-bold">Starter</h3>
                <p className="text-light-fg-muted dark:text-retro-fg-muted mt-2 mb-6">Perfect for a quick test drive.</p>
                <div className="my-4"><span className="text-4xl font-extrabold">$0</span></div>
                <ul className="space-y-3 mb-8">
                    <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-light-secondary dark:text-retro-cyan" /><span>1 Free Photo Credit</span></li>
                    <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-light-secondary dark:text-retro-cyan" /><span>Standard Backgrounds</span></li>
                    <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-light-secondary dark:text-retro-cyan" /><span>Basic Clothing Options</span></li>
                </ul>
                <button onClick={onGetStarted} className="w-full mt-auto px-4 py-2.5 bg-light-bg dark:bg-retro-bg border-2 border-light-border dark:border-retro-border font-bold hover:border-light-primary dark:hover:border-retro-cyan hover:text-light-primary dark:hover:text-retro-cyan transition-all rounded-lg">Get Started</button>
            </div>

            {/* Card 2: Pay & Go (Highlighted) */}
            <div className="relative bg-light-panel dark:bg-retro-panel p-8 border-2 border-light-primary dark:border-retro-cyan text-left h-full flex flex-col rounded-lg dark:shadow-[0_0_20px_#00f5f5]">
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 text-sm bg-light-primary dark:bg-retro-cyan text-white dark:text-retro-bg font-bold rounded-full uppercase tracking-wider">Most Popular</div>
                <h3 className="text-xl font-bold">Pay & Go</h3>
                <p className="text-light-fg-muted dark:text-retro-fg-muted mt-2 mb-6">Ideal for families or multiple applications.</p>
                <div className="my-4"><span className="text-4xl font-extrabold">$5</span><span className="text-light-fg-muted dark:text-retro-fg-muted"> / one-time</span></div>
                <ul className="space-y-3 mb-8">
                    <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-light-secondary dark:text-retro-cyan" /><span>10 Photo Credits</span></li>
                    <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-light-secondary dark:text-retro-cyan" /><span>Custom Backgrounds</span></li>
                    <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-light-secondary dark:text-retro-cyan" /><span>All Clothing Options</span></li>
                    <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-light-secondary dark:text-retro-cyan" /><span>High-Resolution Downloads</span></li>
                </ul>
                <button onClick={onGetStarted} className="w-full mt-auto px-4 py-2.5 bg-light-primary dark:bg-retro-pink text-white dark:text-retro-bg font-bold hover:opacity-90 dark:hover:bg-retro-cyan transition-colors duration-300 rounded-lg dark:shadow-[4px_4px_0px_#00f5f5] dark:text-shadow-[1px_1px_2px_rgba(0,0,0,0.5)]">Buy Credits</button>
            </div>

            {/* Card 3: Pro Annual */}
            <div className="bg-light-panel dark:bg-retro-panel p-8 border-2 border-light-border dark:border-retro-border text-left h-full flex flex-col rounded-lg">
                <h3 className="text-xl font-bold">Pro Annual</h3>
                <p className="text-light-fg-muted dark:text-retro-fg-muted mt-2 mb-6">For professionals and frequent users.</p>
                <div className="my-4"><span className="text-4xl font-extrabold">$29</span><span className="text-light-fg-muted dark:text-retro-fg-muted"> / year</span></div>
                 <ul className="space-y-3 mb-8">
                    <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-light-secondary dark:text-retro-cyan" /><span>Unlimited Photos</span></li>
                    <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-light-secondary dark:text-retro-cyan" /><span>All Pro Features</span></li>
                    <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-light-secondary dark:text-retro-cyan" /><span>Priority Support</span></li>
                    <li className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-light-secondary dark:text-retro-cyan" /><span>Early Access to New Features</span></li>
                </ul>
                <button onClick={onGetStarted} className="w-full mt-auto px-4 py-2.5 bg-light-bg dark:bg-retro-bg border-2 border-light-border dark:border-retro-border font-bold hover:border-light-primary dark:hover:border-retro-cyan hover:text-light-primary dark:hover:text-retro-cyan transition-all rounded-lg">Go Pro</button>
            </div>
        </div>
      </Section>

      {/* Final CTA */}
      <section className="py-16">
        <div className="bg-light-panel dark:bg-retro-panel text-light-fg dark:text-retro-fg p-12 border-2 border-light-border dark:border-retro-border text-center rounded-lg scroll-animate">
            <h2 className="text-3xl font-bold mb-4 dark:text-shadow-[0_0_8px_#ff00f1]">Ready for Your Perfect ID Photo?</h2>
            <p className="text-light-fg-muted dark:text-retro-fg-muted max-w-xl mx-auto mb-8">Stop worrying about compliance rules and photo booths. Generate your perfect passport photo in less than a minute.</p>
            <button onClick={onGetStarted} className="px-6 py-3 bg-light-primary dark:bg-retro-pink text-white dark:text-retro-bg font-bold hover:opacity-90 dark:hover:bg-retro-cyan transition-all duration-300 rounded-lg dark:shadow-[4px_4px_0px_#00f5f5] dark:text-shadow-[1px_1px_2px_rgba(0,0,0,0.5)]">
                Start for Free
            </button>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;