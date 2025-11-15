export type AppStep = 'LANDING' | 'SELECT' | 'CUSTOMIZE' | 'GENERATING' | 'RESULT' | 'SUPPORT';

export interface CustomizationOptions {
  background: {
    type: 'color' | 'image';
    value: string; // Color name or Base64 string of the image
  };
  clothType: string;
  clothColor: string;
}