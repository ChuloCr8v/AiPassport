import React from 'react';

interface ResultDisplayProps {
  originalImage: string;
  generatedImage: string;
  onStartOver: () => void;
  onRestyle: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ originalImage, generatedImage, onStartOver, onRestyle }) => {

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = 'passport_photo.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const ImageCard: React.FC<{title: string; imgSrc: string; isGenerated?: boolean}> = ({ title, imgSrc, isGenerated }) => (
    <div className="flex flex-col items-center">
        <h3 className="text-lg font-bold text-light-fg-muted dark:text-retro-fg-muted mb-3 uppercase tracking-wider">{title}</h3>
        <div className={`w-full max-w-sm aspect-[3/4] bg-light-panel dark:bg-retro-panel rounded-lg overflow-hidden p-1 border-2 ${isGenerated ? 'border-light-secondary dark:border-retro-cyan' : 'border-light-border dark:border-retro-border'}`} style={isGenerated ? {boxShadow: '0 0 10px #00f5f5'} : {}}>
            <img src={imgSrc} alt={title} className="w-full h-full object-cover rounded-md" />
        </div>
    </div>
  );

  return (
    <div className="flex flex-col items-center text-center animate-fade-in">
      <h2 className="text-3xl font-bold text-light-fg dark:text-retro-fg mb-2 dark:text-shadow-[0_0_8px_#ff00f1]">Your Official Photo is Ready!</h2>
      <p className="text-light-fg-muted dark:text-retro-fg-muted mb-8">Download your new photo, or go back to make changes.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl mb-8">
        <ImageCard title="Original Image" imgSrc={`data:image/jpeg;base64,${originalImage}`} />
        <ImageCard title="Generated Photo" imgSrc={generatedImage} isGenerated />
      </div>
      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-lg mt-4">
        <button
          onClick={handleDownload}
          className="w-full px-4 py-2.5 bg-light-primary dark:bg-retro-pink text-white dark:text-retro-bg font-bold hover:opacity-90 dark:hover:bg-retro-cyan transition-colors duration-300 rounded-lg"
        >
          Download Photo
        </button>
        <button
          onClick={onRestyle}
          className="w-full px-4 py-2.5 bg-light-panel dark:bg-retro-panel border-2 border-light-border dark:border-retro-border font-bold hover:border-light-primary dark:hover:border-retro-cyan hover:text-light-primary dark:hover:text-retro-cyan transition-all rounded-lg"
        >
          Try Different Style
        </button>
        <button
          onClick={onStartOver}
          className="w-full px-4 py-2.5 text-light-fg-muted dark:text-retro-fg-muted font-bold hover:bg-light-panel dark:hover:bg-retro-panel transition rounded-lg"
        >
          Start New Photo
        </button>
      </div>
    </div>
  );
};

export default ResultDisplay;
