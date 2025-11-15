import React from 'react';
import { Camera, Ruler, Image as ImageIcon } from 'lucide-react';

const guidesData = [
    {
        icon: Camera,
        title: "How to Take the Perfect Source Photo",
        description: "Learn the dos and don'ts of lighting, angles, and expression for the best AI results."
    },
    {
        icon: Ruler,
        title: "Understanding Passport Photo Rules",
        description: "A country-by-country breakdown of common requirements for size, background, and more."
    },
    {
        icon: ImageIcon,
        title: "Using Custom Backgrounds Effectively",
        description: "Tips for choosing and uploading a custom background image for a professional look."
    },
];

const GuideCard: React.FC<typeof guidesData[0]> = ({ icon: Icon, title, description }) => (
    <a href="#" onClick={(e) => e.preventDefault()} className="block p-6 bg-light-bg dark:bg-retro-bg border-2 border-light-border dark:border-retro-border rounded-lg hover:border-light-primary dark:hover:border-retro-cyan hover:bg-light-panel/50 dark:hover:bg-retro-panel/50 transition-all group">
        <Icon className="w-8 h-8 mb-4 text-light-primary dark:text-retro-cyan group-hover:scale-110 transition-transform dark:drop-shadow-[0_0_5px_#00f5f5]" />
        <h3 className="font-bold text-light-fg dark:text-retro-fg mb-2">{title}</h3>
        <p className="text-sm text-light-fg-muted dark:text-retro-fg-muted">{description}</p>
    </a>
);

const Guides: React.FC = () => {
    return (
        <div>
            <h2 className="text-2xl font-bold mb-6 text-light-fg dark:text-retro-fg">Guides & Tutorials</h2>
            <div className="space-y-4">
                {guidesData.map((guide, index) => (
                    <GuideCard key={index} {...guide} />
                ))}
            </div>
        </div>
    );
};

export default Guides;
