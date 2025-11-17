'use client';

import * as React from 'react';
import { translations } from '@/lib/translations';
import { translateText } from '@/ai/flows/translate-flow';

type Language = 'en' | 'es' | 'fr' | 'nl' | 'ar';

type TranslationContextType = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
  isTranslating: boolean;
};

const TranslationContext = React.createContext<TranslationContextType | undefined>(undefined);

export function TranslationProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = React.useState<Language>('en');
  const [isTranslating, setIsTranslating] = React.useState(false);
  const [translationCache, setTranslationCache] = React.useState<Record<string, Record<string, string>>>({});

  const t = React.useCallback((key: string, vars?: Record<string, string | number>): string => {
    let baseTranslation: string;

    if (translationCache[language] && translationCache[language][key]) {
      baseTranslation = translationCache[language][key];
    } else {
      // Fallback to English if translation not available
      baseTranslation = translations[language]?.[key] || translations['en'][key] || key;
    }

    if (vars) {
      Object.keys(vars).forEach(varKey => {
        const regex = new RegExp(`{${varKey}}`, 'g');
        baseTranslation = baseTranslation.replace(regex, String(vars[varKey]));
      });
    }

    return baseTranslation;
  }, [language, translationCache]);

  const translateAll = React.useCallback(async (targetLanguage: Language) => {
    if (targetLanguage === 'en') {
      setTranslationCache(prev => ({...prev, [targetLanguage]: translations.en}));
      setIsTranslating(false);
      return;
    }
    
    // If we have it in memory, use it
    if (translationCache[targetLanguage] && Object.keys(translationCache[targetLanguage]).length > 10) {
      setIsTranslating(false);
      return;
    }

    setIsTranslating(true);
    const keysToTranslate = Object.keys(translations['en']);
    const newTranslations: Record<string, string> = {};

    const translationPromises = keysToTranslate.map(async (key) => {
      try {
        const sourceText = translations['en'][key];
        // Use in-memory cache if available before calling API
        if (translationCache[targetLanguage]?.[key]) {
           newTranslations[key] = translationCache[targetLanguage][key];
           return;
        }
        const translatedText = await translateText({ text: sourceText, targetLanguage });
        newTranslations[key] = translatedText;
      } catch (error) {
        console.error(`Failed to translate key: ${key}`, error);
        newTranslations[key] = translations['en'][key]; // Fallback to English
      }
    });

    await Promise.all(translationPromises);

    setTranslationCache(prevCache => ({
      ...prevCache,
      [targetLanguage]: newTranslations
    }));
    setIsTranslating(false);
  }, [translationCache]);

  const handleSetLanguage = React.useCallback((newLanguage: Language) => {
    setLanguage(newLanguage);
    translateAll(newLanguage);
  }, [translateAll]);
  
  // Pre-load english translations
  React.useEffect(() => {
    setTranslationCache(prev => ({...prev, en: translations.en}));
  }, []);

  const value = {
    language,
    setLanguage: handleSetLanguage,
    t,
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
