import React, { useRef, useState, useCallback } from 'react';
import { Upload, Sun, Image, Eye, SmilePlus } from 'lucide-react';

interface ImageSelectorProps {
  onImageSelected: (file: File) => void;
}

const ImageSelector: React.FC<ImageSelectorProps> = ({ onImageSelected }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageSelected(file);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);
  
  const handleDragIn = useCallback((e: React.DragEvent) => {
    handleDrag(e);
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      setIsDragging(true);
    }
  }, [handleDrag]);
  
  const handleDragOut = useCallback((e: React.DragEvent) => {
    handleDrag(e);
    setIsDragging(false);
  }, [handleDrag]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    handleDrag(e);
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onImageSelected(e.dataTransfer.files[0]);
      e.dataTransfer.clearData();
    }
  }, [handleDrag, onImageSelected]);
  
  const Guideline: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-light-primary/10 dark:bg-retro-cyan/10 text-light-primary dark:text-retro-cyan mt-1 rounded-lg dark:drop-shadow-[0_0_4px_#00f5f5]">
            {icon}
        </div>
        <div>
            <h4 className="font-bold text-light-fg dark:text-retro-fg">{title}</h4>
            <p className="text-sm text-light-fg-muted dark:text-retro-fg-muted">{children}</p>
        </div>
    </div>
  );
  
  const ActionButton: React.FC<{icon: React.ReactNode; title: string; subtitle: string; onClick: () => void}> = ({icon, title, subtitle, onClick}) => (
    <button 
      onClick={onClick} 
      className="w-full p-6 bg-light-panel dark:bg-retro-panel border-2 border-light-border dark:border-retro-border rounded-lg text-left flex items-center gap-4 hover:border-light-primary dark:hover:border-retro-cyan hover:bg-light-primary/5 dark:hover:bg-retro-cyan/5 transition-all group"
    >
      <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-light-primary/10 dark:bg-retro-cyan/10 text-light-primary dark:text-retro-cyan rounded-lg transition-colors group-hover:bg-light-primary group-hover:text-white dark:group-hover:bg-retro-cyan dark:group-hover:text-retro-bg">
        {icon}
      </div>
      <div>
        <h3 className="text-lg font-bold text-light-fg dark:text-retro-fg">{title}</h3>
        <p className="text-sm text-light-fg-muted dark:text-retro-fg-muted">{subtitle}</p>
      </div>
    </button>
  );

  return (
    <div className="w-full max-w-5xl mx-auto animate-fade-in p-4">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-light-fg dark:text-retro-fg dark:text-shadow-[0_0_8px_#ff00f1]">
          Provide a Photo to Start
        </h2>
        <p className="mt-2 max-w-2xl mx-auto text-light-fg-muted dark:text-retro-fg-muted">
          Upload a clear, recent photo of yourself from your device.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        {/* Left column: Upload area */}
        <div className="flex flex-col gap-6">
            <ActionButton
                icon={<Upload className="w-6 h-6" />}
                title="Upload a Photo"
                subtitle="From your computer or phone"
                onClick={handleUploadClick}
            />
            <div 
              onDragEnter={handleDragIn}
              onDragLeave={handleDragOut}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`relative flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg transition-colors duration-200 text-center bg-light-panel/50 dark:bg-retro-panel/50 ${isDragging ? 'border-light-primary dark:border-retro-pink' : 'border-light-border dark:border-retro-border'}`}
            >
              <Upload className="w-10 h-10 text-light-fg-muted dark:text-retro-fg-muted mb-3" />
              <p className="font-semibold text-light-fg dark:text-retro-fg">Or drag & drop photo here</p>
              <p className="text-xs text-light-fg-muted dark:text-retro-fg-muted mt-2">Max file size: 5MB</p>
            </div>
             <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/png, image/jpeg"
              className="hidden"
            />
        </div>
        
        {/* Right column: Guidelines */}
        <div className="bg-light-panel dark:bg-retro-panel border-2 border-light-border dark:border-retro-border p-6 rounded-lg">
          <h3 className="text-xl font-bold text-light-fg dark:text-retro-fg mb-5">Tips for the Best Results</h3>
          <div className="space-y-5">
            <Guideline icon={<Sun className="w-5 h-5" />} title="Good Lighting">
              Face a window or light source. Avoid strong shadows on your face.
            </Guideline>
            <Guideline icon={<Image className="w-5 h-5" />} title="Plain Background">
              A plain background is great, but don't worry—our AI can change it.
            </Guideline>
            <Guideline icon={<Eye className="w-5 h-5" />} title="Look Forward">
              Look towards the camera. Our AI can make small adjustments for you.
            </Guideline>
            <Guideline icon={<SmilePlus className="w-5 h-5" />} title="Neutral Expression">
              A neutral expression or a gentle, natural smile works best.
            </Guideline>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageSelector;