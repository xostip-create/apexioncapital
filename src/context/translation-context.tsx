'use client';

import * as React from 'react';
import { translateText } from '@/ai/flows/translate-flow';

type TranslationContextType = {
  language: string;
  setLanguage: (language: string) => void;
  translate: (text: string) => Promise<string>;
  isTranslating: boolean;
};

const TranslationContext = React.createContext<TranslationContextType | undefined>(undefined);

export function TranslationProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = React.useState('en');
  const [isTranslating, setIsTranslating] = React.useState(false);

  // Simple cache to avoid re-translating the same text.
  // Cache key: `${language}:${text}`
  const cache = React.useRef<Map<string, string>>(new Map());

  const translate = React.useCallback(
    async (text: string): Promise<string> => {
      if (!text || language === 'en') {
        return text;
      }
      
      const cacheKey = `${language}:${text}`;
      if (cache.current.has(cacheKey)) {
        return cache.current.get(cacheKey)!;
      }

      setIsTranslating(true);
      try {
        const translated = await translateText({ text, targetLanguage: language });
        cache.current.set(cacheKey, translated);
        return translated;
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
