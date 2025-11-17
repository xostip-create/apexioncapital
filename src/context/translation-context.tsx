'use client';

import * as React from 'react';
import { translateText } from '@/ai/flows/translate-flow';

type TranslationContextType = {
  language: string;
  setLanguage: (language: string) => void;
  translate: (text: string) => Promise<string>;
  isTranslating: boolean;
  setIsTranslating: (isTranslating: boolean) => void;
};

const TranslationContext = React.createContext<TranslationContextType | undefined>(undefined);

export function TranslationProvider({ children }: { children: React.ReactNode }) {
  const [language, internalSetLanguage] = React.useState('en');
  const [isTranslating, setIsTranslating] = React.useState(false);

  // In-memory cache to avoid re-fetching for the same session.
  const localCache = React.useRef<Map<string, string>>(new Map());

  const setLanguage = (newLanguage: string) => {
    if (newLanguage === language) return;
    internalSetLanguage(newLanguage);
  };


  const translate = React.useCallback(
    async (text: string): Promise<string> => {
      if (!text || language === 'en') {
        return text;
      }
      
      const cacheKey = `${language}:${text}`;
      if (localCache.current.has(cacheKey)) {
        return localCache.current.get(cacheKey)!;
      }

      setIsTranslating(true);
      try {
        const translatedFromAPI = await translateText({ text, targetLanguage: language });
        localCache.current.set(cacheKey, translatedFromAPI);
        return translatedFromAPI;
      } catch (error) {
        console.error('Translation failed:', error);
        return text; // Fallback to original text on error
      } finally {
        setIsTranslating(false);
      }
    },
    [language]
  );

  const value = {
    language,
    setLanguage,
    translate,
    isTranslating,
    setIsTranslating,
  };

  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  const context = React.useContext(TranslationContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
}
