import React, { useState, useRef, useEffect } from 'react';
import { CustomizationOptions } from '../types';
import { fileToBase64 } from '../utils/imageUtils';
import { ArrowLeft, Image, AlertTriangle } from 'lucide-react';

interface CustomizerProps {
  imageSrc: string;
  onGenerate: (options: CustomizationOptions) => void;
  onBack: () => void;
}

const clothTypes = [
  'Formal Suit',
  'Business Jacket',
  'Blazer',
  'Collared Shirt',
  'Button-down Shirt',
  'Blouse',
  'Sheath Dress',
  'Turtleneck',
  'Crewneck Sweater',
  'Polo Shirt',
  'V-neck Shirt',
  'T-shirt',
  'Hoodie',
  'Denim Jacket',
];
const backgroundColors: { [key: string]: string } = { 'White': '#ffffff', 'Light Gray': '#f3f4f6', 'Light Blue': '#e0f2fe' };
const clothColorPresets: { [key: string]: string } = { 'Black': '#111827', 'Navy': '#1e3a8a', 'Gray': '#4b5563', 'White': '#f9fafb' };

const Customizer: React.FC<CustomizerProps> = ({ imageSrc, onGenerate, onBack }) => {
  const [background, setBackground] = useState<CustomizationOptions['background']>({ type: 'color', value: backgroundColors['White'] });
  const [clothType, setClothType] = useState(clothTypes[0]);
  const [clothColor, setClothColor] = useState(clothColorPresets['Black']);
  const [error, setError] = useState<string | null>(null);
  const bgFileInputRef = useRef<HTMLInputElement>(null);
  const [backgroundFile, setBackgroundFile] = useState<File | null>(null);

  const [bgColorInput, setBgColorInput] = useState(backgroundColors['White']);
  const [clothColorInput, setClothColorInput] = useState(clothColorPresets['Black']);
  
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);


  // This effect safely handles the async processing of a selected background image file.
  // It's triggered when `backgroundFile` state changes.
  useEffect(() => {
    if (!backgroundFile) {
      return;
    }

    // A flag to prevent state updates if the component unmounts during processing.
    let isCancelled = false;

    const processFile = async () => {
      setError(null);
      try {
        const base64 = await fileToBase64(backgroundFile);
        // Only update state if the component is still mounted.
        if (!isCancelled) {
          setBackground({ type: 'image', value: base64 });
        }
      } catch (err) {
        if (!isCancelled) {
          const errorMessage = err instanceof Error ? err.message : "Failed to load background image.";
          setError(errorMessage);
          console.error(err);
        }
      }
    };

    processFile();

    // The cleanup function will run if the component unmounts before processing is complete.
    return () => {
      isCancelled = true;
    };
  }, [backgroundFile]);

  const handleBgColorInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setBgColorInput(value);
    if (/^#([0-9A-F]{3}){1,2}$/i.test(value)) {
      setBackground({ type: 'color', value });
    }
  };

  const handleBgColorInputBlur = () => {
    if (background.type === 'color' && !/^#([0-9A-F]{3}){1,2}$/i.test(bgColorInput)) {
      setBgColorInput(background.value);
    }
  };

  const handleClothColorInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setClothColorInput(value);
    if (/^#([0-9A-F]{3}){1,2}$/i.test(value)) {
      setClothColor(value);
    }
  };
  
  const handleClothColorInputBlur = () => {
    if (!/^#([0-9A-F]{3}){1,2}$/i.test(clothColorInput)) {
      setClothColorInput(clothColor);
    }
  };

  const handleBackgroundFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Set the file to state, which will trigger the useEffect to process it.
      setBackgroundFile(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate({
      background,
      clothType,
      clothColor,
    });
  };
  
  const FormField: React.FC<{label: string, children: React.ReactNode, className?: string}> = ({label, children, className}) => (
    <div className={className}>
        <label className="block text-sm font-bold text-light-fg dark:text-retro-fg mb-2 uppercase tracking-wider">{label}</label>
        {children}
    </div>
  );

  const isCustomClothColor = !Object.values(clothColorPresets).includes(clothColor);
  const isCustomBackgroundColor = background.type === 'color' && !Object.values(backgroundColors).includes(background.value);

  return (
    <>
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 h-full animate-fade-in">
        <div className="lg:w-1/2 flex flex-col items-center">
          <div className="w-full max-w-md sticky top-8">
              <h2 className="text-2xl font-bold text-center mb-4">Your Original Photo</h2>
              <div className="aspect-[3/4] bg-light-panel dark:bg-retro-panel rounded-lg overflow-hidden border-2 border-light-border dark:border-retro-border">
                <img src={`data:image/jpeg;base64,${imageSrc}`} alt="Your selection" className="w-full h-full object-cover" />
              </div>
              <button onClick={() => setIsConfirmModalOpen(true)} className="mt-4 flex items-center gap-2 text-sm text-light-fg-muted dark:text-retro-fg-muted hover:text-light-primary dark:hover:text-retro-cyan transition-colors">
                  <ArrowLeft className="w-4 h-4" />
                  <span>Change Photo</span>
              </button>
          </div>
        </div>

        <div className="lg:w-1/2 flex flex-col">
          <h2 className="text-2xl font-bold mb-4">Customize Your ID Photo</h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-6 bg-light-panel dark:bg-retro-panel p-6 border-2 border-light-border dark:border-retro-border flex-grow rounded-lg">
            {error && <div className="text-red-600 dark:text-retro-pink text-sm" role="alert">{error}</div>}
            
            <FormField label="Background">
              <div className="grid grid-cols-2 gap-2 p-1 bg-light-bg dark:bg-retro-bg rounded-lg border border-light-border dark:border-retro-border">
                  <button type="button" onClick={() => {
                      const currentColor = background.type === 'color' ? background.value : backgroundColors['White'];
                      setBackground({type: 'color', value: currentColor });
                      setBgColorInput(currentColor);
                      setBackgroundFile(null); // Clear any pending file to prevent processing
                  }} className={`px-3 py-1.5 text-sm font-bold transition rounded-md ${background.type === 'color' ? 'bg-light-primary dark:bg-retro-cyan text-white dark:text-retro-bg' : 'text-light-fg-muted dark:text-retro-fg-muted'}`}>Color</button>
                  <button type="button" onClick={() => bgFileInputRef.current?.click()} className={`px-3 py-1.5 text-sm font-bold transition rounded-md ${background.type === 'image' ? 'bg-light-primary dark:bg-retro-cyan text-white dark:text-retro-bg' : 'text-light-fg-muted dark:text-retro-fg-muted'}`}>Image</button>
              </div>
              {background.type === 'color' ? (
                  <div className="mt-3 space-y-3">
                      <div className="flex items-center gap-2 flex-wrap">
                          {Object.entries(backgroundColors).map(([name, hex]) => (
                              <button key={name} type="button" onClick={() => {
                                  setBackground({ type: 'color', value: hex });
                                  setBgColorInput(hex);
                              }} className={`px-3 py-1 text-sm rounded-lg transition-colors border-2 ${background.value === hex ? 'bg-light-primary dark:bg-retro-pink text-white dark:text-retro-fg border-light-primary dark:border-retro-pink' : 'border-light-border dark:border-retro-border bg-light-bg dark:bg-retro-bg hover:border-light-primary dark:hover:border-retro-cyan'}`}>{name}</button>
                          ))}
                      </div>
                       <div className="flex items-center gap-2 pt-3 border-t-2 border-light-border dark:border-retro-border">
                          <div className="relative w-8 h-8 flex-shrink-0">
                              <input 
                                  type="color" 
                                  value={background.type === 'color' ? background.value : '#ffffff'} 
                                  onChange={(e) => {
                                      setBackground({ type: 'color', value: e.target.value });
                                      setBgColorInput(e.target.value);
                                  }}
                                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                  aria-label="Custom background color picker"
                              />
                              <div className={`w-full h-full rounded-lg border-2 border-light-border dark:border-retro-border ${isCustomBackgroundColor ? 'ring-2 ring-light-primary dark:ring-retro-cyan ring-offset-2 ring-offset-light-panel dark:ring-offset-retro-panel' : ''}`} style={{ backgroundColor: background.type === 'color' ? background.value : '#ffffff' }}></div>
                          </div>
                          <input 
                              type="text" 
                              value={bgColorInput}
                              onChange={handleBgColorInputChange}
                              onBlur={handleBgColorInputBlur}
                              className="w-full bg-light-bg dark:bg-retro-bg border-2 border-light-border dark:border-retro-border p-1 rounded-lg text-sm font-mono focus:ring-1 focus:ring-light-primary dark:focus:ring-retro-cyan focus:border-light-primary dark:focus:border-retro-cyan transition"
                              aria-label="Background color hex code"
                              maxLength={7}
                          />
                      </div>
                  </div>
              ) : (
                  <button type="button" onClick={() => bgFileInputRef.current?.click()} className="mt-3 flex items-center justify-center gap-2 w-full p-4 border-2 border-dashed border-light-border dark:border-retro-border text-light-fg-muted dark:text-retro-fg-muted hover:border-light-primary dark:hover:border-retro-cyan hover:text-light-primary dark:hover:text-retro-cyan transition-colors rounded-lg">
                      <Image className="w-6 h-6" />
                      <span>{background.value && background.type === 'image' ? 'Change background image' : 'Select background image'}</span>
                  </button>
              )}
               <input type="file" ref={bgFileInputRef} onChange={handleBackgroundFileChange} accept="image/png, image/jpeg" className="hidden" />
            </FormField>
            
            <FormField label="Clothing Style">
              <select name="clothType" value={clothType} onChange={(e) => setClothType(e.target.value)} className="w-full bg-light-bg dark:bg-retro-bg border-2 border-light-border dark:border-retro-border p-2 rounded-lg focus:ring-1 focus:ring-light-primary dark:focus:ring-retro-cyan focus:border-light-primary dark:focus:border-retro-cyan transition appearance-none">
                {clothTypes.map(type => <option key={type} value={type}>{type}</option>)}
              </select>
            </FormField>

            <FormField label="Clothing Color">
              <div className="space-y-3">
                <div className="flex items-center gap-3 flex-wrap">
                  {Object.entries(clothColorPresets).map(([name, hex]) => (
                    <button type="button" key={name} onClick={() => {
                      setClothColor(hex);
                      setClothColorInput(hex);
                    }} className={`w-8 h-8 rounded-lg transition-transform transform focus:outline-none ring-offset-2 ring-offset-light-panel dark:ring-offset-retro-panel ring-light-primary dark:ring-retro-cyan ${clothColor === hex ? 'ring-2' : ''}`} style={{ backgroundColor: hex }} aria-label={name}></button>
                  ))}
                </div>
                <div className="flex items-center gap-2 pt-3 border-t-2 border-light-border dark:border-retro-border">
                    <div className="relative w-8 h-8 flex-shrink-0">
                        <input 
                            type="color" 
                            value={clothColor} 
                            onChange={(e) => {
                                setClothColor(e.target.value);
                                setClothColorInput(e.target.value);
                            }}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            aria-label="Custom clothing color picker"
                        />
                        <div className={`w-full h-full rounded-lg border-2 border-light-border dark:border-retro-border ${isCustomClothColor ? 'ring-2 ring-light-primary dark:ring-retro-cyan ring-offset-2 ring-offset-light-panel dark:ring-offset-retro-panel' : ''}`} style={{ backgroundColor: clothColor }}></div>
                    </div>
                    <input 
                        type="text" 
                        value={clothColorInput}
                        onChange={handleClothColorInputChange}
                        onBlur={handleClothColorInputBlur}
                        className="w-full bg-light-bg dark:bg-retro-bg border-2 border-light-border dark:border-retro-border p-1 rounded-lg text-sm font-mono focus:ring-1 focus:ring-light-primary dark:focus:ring-retro-cyan focus:border-light-primary dark:focus:border-retro-cyan transition"
                        aria-label="Clothing color hex code"
                        maxLength={7}
                    />
                </div>
              </div>
            </FormField>

            <div className="mt-auto pt-6 border-t-2 border-light-border dark:border-retro-border">
              <button type="submit" className="w-full px-4 py-2.5 bg-light-primary dark:bg-retro-pink text-white dark:text-retro-bg font-bold hover:opacity-90 dark:hover:bg-retro-cyan transition-colors duration-300 rounded-lg dark:shadow-[4px_4px_0px_#00f5f5] dark:text-shadow-[1px_1px_2px_rgba(0,0,0,0.5)]">
                Create My Passport Photo
              </button>
            </div>
          </form>
        </div>
      </div>
      
      {/* Confirmation Modal */}
      {isConfirmModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in"
          aria-labelledby="modal-title"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-light-panel dark:bg-retro-panel p-6 rounded-lg shadow-2xl max-w-sm w-full mx-4 border-2 border-light-border dark:border-retro-border">
            <div className="flex items-start gap-4">
              <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-100 dark:bg-retro-pink/20 sm:mx-0 sm:h-10 sm:w-10">
                <AlertTriangle className="h-6 w-6 text-red-600 dark:text-retro-pink" aria-hidden="true" />
              </div>
              <div className="mt-0 text-left">
                <h3 className="text-lg leading-6 font-bold text-light-fg dark:text-retro-fg" id="modal-title">
                  Unsaved Changes
                </h3>
                <div className="mt-2">
                  <p className="text-sm text-light-fg-muted dark:text-retro-fg-muted">
                    Are you sure you want to discard your customizations and select a new photo? This action cannot be undone.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse gap-3">
              <button
                type="button"
                onClick={() => {
                  onBack();
                  setIsConfirmModalOpen(false); // Should not be necessary as component unmounts
                }}
                className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-red-600 dark:bg-retro-pink text-base font-medium text-white dark:text-retro-bg hover:bg-red-700 dark:hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 dark:focus:ring-retro-pink sm:w-auto sm:text-sm transition-colors"
              >
                Discard Changes
              </button>
              <button
                type="button"
                onClick={() => setIsConfirmModalOpen(false)}
                className="mt-3 w-full inline-flex justify-center rounded-md border-2 border-light-border dark:border-retro-border shadow-sm px-4 py-2 bg-light-panel dark:bg-retro-panel text-base font-medium hover:bg-light-bg dark:hover:bg-retro-bg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-light-primary dark:focus:ring-retro-cyan sm:mt-0 sm:w-auto sm:text-sm transition-colors"
              >
                Stay Here
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Customizer;