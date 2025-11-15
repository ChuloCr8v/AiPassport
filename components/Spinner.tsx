import React from 'react';
import { LoaderCircle } from 'lucide-react';

interface SpinnerProps {
    text: string;
}

const Spinner: React.FC<SpinnerProps> = ({ text }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-4 text-center">
        <LoaderCircle className="animate-spin h-10 w-10 text-light-primary dark:text-retro-cyan dark:drop-shadow-[0_0_5px_#00f5f5]" />
      <p className="text-lg font-medium text-light-fg dark:text-retro-fg">
        {text}
      </p>
    </div>
  );
};

export default Spinner;
