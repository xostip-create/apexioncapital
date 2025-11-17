'use client';

import * as React from 'react';
import { translations } from '@/lib/translations';

type Language = 'en' | 'es' | 'fr' | 'nl' | 'ar';

type TranslationContextType = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
  isTranslating: boolean; // Kept for potential future use with async translations
};

const TranslationContext = React.createContext<TranslationContextType | undefined>(undefined);

export function TranslationProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = React.useState<Language>('en');

  const t = React.useCallback((key: string, vars?: Record<string, string | number>): string => {
    let baseTranslation: string;

    // Use the translation from the static object.
    // Fallback to English if translation for the current language is not available, then fallback to the key itself.
    baseTranslation = translations[language]?.[key] || translations['en'][key] || key;

    // Replace variables if any
    if (vars) {
      Object.keys(vars).forEach(varKey => {
        const regex = new RegExp(`{${varKey}}`, 'g');
        baseTranslation = baseTranslation.replace(regex, String(vars[varKey]));
      });
    }

    return baseTranslation;
  }, [language]);


  const value = {
    language,
    setLanguage,
    t,
    isTranslating: false, // Since translations are now synchronous, this is always false.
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
