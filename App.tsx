import React, { useState, useCallback, useEffect } from 'react';
import { CustomizationOptions, AppStep } from './types';
import { generatePassportPhoto } from './services/geminiService';
import { fileToBase64 } from './utils/imageUtils';

import Header from './components/Header';
import LandingPage from './components/LandingPage';
import ImageSelector from './components/ImageSelector';
import Customizer from './components/Customizer';
import ResultDisplay from './components/ResultDisplay';
import Spinner from './components/Spinner';
import Footer from './components/Footer';
import SupportPage from './components/SupportPage';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>('LANDING');
  const [userImage, setUserImage] = useState<string | null>(null); // Base64 string without data URI prefix
  const [generatedImage, setGeneratedImage] = useState<string | null>(null); // Full data URI
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  // Theme effect
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove(theme === 'dark' ? 'light' : 'dark');
    root.classList.add(theme);
  }, [theme]);
  
  // Scroll to top on step change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);
  
  // State reset logic
  const resetImageState = useCallback(() => {
    setUserImage(null);
    setGeneratedImage(null);
    setIsLoading(false);
    setError(null);
  }, []);

  // Navigation handlers
  const handleGoHome = useCallback(() => {
    resetImageState();
    setStep('LANDING');
  }, [resetImageState]);
  
  const handleStart = useCallback(() => setStep('SELECT'), []);
  const handleGoToSupport = useCallback(() => setStep('SUPPORT'), []);

  const handleStartOver = useCallback(() => {
    resetImageState();
    setStep('SELECT');
  }, [resetImageState]);

  const handleRestyle = useCallback(() => {
    setGeneratedImage(null);
    setError(null);
    setStep('CUSTOMIZE');
  }, []);
  
  // Async operation handlers
  const handleImageSelected = useCallback(async (file: File) => {
    setIsLoading(true);
    setError(null);
    setStep('CUSTOMIZE'); // Go to next step optimistically
    try {
      const base64Image = await fileToBase64(file);
      setUserImage(base64Image);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to process image: ${errorMessage}`);
      setStep('SELECT'); // Go back on error
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleGeneration = useCallback(async (options: CustomizationOptions) => {
    if (!userImage) {
        setError("Original user image not found. Please start over.");
        setStep('SELECT');
        return;
    };

    setIsLoading(true);
    setError(null);
    setStep('GENERATING');

    try {
      const result = await generatePassportPhoto(userImage, options);
      if (result) {
        setGeneratedImage(`data:image/png;base64,${result}`);
        setStep('RESULT');
      } else {
        throw new Error("The AI couldn't generate an image. Please try a different picture or adjust options.");
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred during generation.';
      setError(errorMessage);
      setStep('CUSTOMIZE'); // Allow user to retry
    } finally {
      setIsLoading(false);
    }
  }, [userImage]);
  
  const renderContent = () => {
    if (isLoading && (step === 'CUSTOMIZE' || step === 'SELECT')) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <Spinner text='Processing Image...' />
        </div>
      );
    }

    if (step === 'GENERATING') {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-4">
              <Spinner text='Generating Photorealistic Output...' />
              <p className="text-sm mt-4 text-light-fg-muted dark:text-retro-fg-muted">Our AI is meticulously crafting your photo. This may take a moment.</p>
            </div>
        )
    }

    switch (step) {
      case 'LANDING':
        return <LandingPage onGetStarted={handleStart} />;
      case 'SELECT':
        return <ImageSelector onImageSelected={handleImageSelected} />;
      case 'CUSTOMIZE':
        if (!userImage) {
            // This should ideally not happen if logic is correct, but as a safeguard:
            handleStartOver();
            return <Spinner text='Redirecting...' />;
        }
        return <Customizer imageSrc={userImage} onGenerate={handleGeneration} onBack={handleStartOver} />;
      case 'RESULT':
        if (!userImage || !generatedImage) {
            handleStartOver();
            return <Spinner text='Redirecting...' />;
        }
        return <ResultDisplay originalImage={userImage} generatedImage={generatedImage} onStartOver={handleStartOver} onRestyle={handleRestyle} />;
      case 'SUPPORT':
        return <SupportPage onBack={handleGoHome} />;
      default:
        return <LandingPage onGetStarted={handleStart} />;
    }
  };

  return (
    <div className="min-h-screen bg-light-bg dark:bg-retro-bg text-light-fg dark:text-retro-fg flex flex-col items-center font-sans antialiased retro-background">
      <Header 
        onGoHome={handleGoHome}
        onCreatePhoto={handleStart}
        onSupportClick={handleGoToSupport}
        step={step}
        theme={theme}
        setTheme={setTheme}
      />
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col flex-grow">
        {error && (
            <div className="w-full my-4 bg-red-100 border border-red-400 text-red-700 dark:bg-retro-pink/10 dark:border-retro-pink dark:text-retro-pink px-4 py-3 rounded-lg animate-fade-in" role="alert">
              <div className="flex justify-between items-center">
                <div>
                    <strong className="font-bold">Error: </strong>
                    <span className="block sm:inline">{error}</span>
                </div>
                <button onClick={() => setError(null)} className="font-bold text-lg leading-none p-1">&times;</button>
              </div>
            </div>
          )}

        <main className="w-full flex-grow flex flex-col py-8">
          {renderContent()}
        </main>
      </div>
      <Footer onSupportClick={handleGoToSupport} />
    </div>
  );
};

export default App;