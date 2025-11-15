import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqData = [
    {
        question: "What kind of photo should I upload for the best results?",
        answer: "Upload a clear, well-lit, forward-facing photo. A plain background helps, but our AI can replace it. Avoid hats, sunglasses, and heavy shadows on your face."
    },
    {
        question: "How does the AI change my clothes and background?",
        answer: "Our advanced AI model analyzes the posture and lighting of your photo to realistically replace your clothing and background. It intelligently blends the new elements to create a seamless, photorealistic image."
    },
    {
        question: "Are the generated photos guaranteed to be accepted?",
        answer: "Our AI is trained on official government requirements to maximize compliance. However, final acceptance is determined by the issuing authority. We recommend double-checking the specific requirements for your application."
    },
    {
        question: "What happens to my uploaded photos?",
        answer: "We prioritize your privacy. Your photos are used only for the generation process and are not stored long-term on our servers or used for any other purpose."
    },
    {
        question: "The generated photo doesn't look right. What should I do?",
        answer: "If you're not satisfied, try using the 'Try Different Style' button to adjust the options or 'Start New Photo' with a different source image. Better lighting and a clearer photo often lead to better results."
    },
    {
        question: "Can I use these photos for documents other than passports?",
        answer: "Yes! The photos are suitable for most official ID needs, including visas, driver's licenses, and professional profiles. Just customize the options to fit the requirements."
    },
];

const FAQItem: React.FC<{ question: string; answer: string; isOpen: boolean; onClick: () => void }> = ({ question, answer, isOpen, onClick }) => (
    <div className="border-b-2 border-light-border dark:border-retro-border">
        <button onClick={onClick} className="flex justify-between items-center w-full py-4 text-left group">
            <h3 className="font-bold text-light-fg dark:text-retro-fg group-hover:text-light-primary dark:group-hover:text-retro-cyan transition-colors">{question}</h3>
            <ChevronDown className={`w-5 h-5 transition-transform flex-shrink-0 ${isOpen ? 'rotate-180 text-light-primary dark:text-retro-cyan' : ''}`} />
        </button>
        <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-screen' : 'max-h-0'}`}>
            <p className="pb-4 text-light-fg-muted dark:text-retro-fg-muted">{answer}</p>
        </div>
    </div>
);

const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div>
            <h2 className="text-2xl font-bold mb-6 text-light-fg dark:text-retro-fg">Frequently Asked Questions</h2>
            <div className="space-y-0">
                {faqData.map((item, index) => (
                    <FAQItem
                        key={index}
                        question={item.question}
                        answer={item.answer}
                        isOpen={openIndex === index}
                        onClick={() => handleToggle(index)}
                    />
                ))}
            </div>
        </div>
    );
};
export default FAQ;
