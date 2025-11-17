'use client';

import * as React from 'react';
import { translateText } from '@/ai/flows/translate-flow';
import { useFirestore } from '@/firebase';
import { collection, query, where, getDocs, addDoc } from 'firebase/firestore';

// A simple hashing function to create a consistent ID for the source text.
// This is not a cryptographic hash, just a way to generate a string hash.
async function hashString(text: string): Promise<string> {
    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-1', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
}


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
  const firestore = useFirestore();

  // In-memory cache to avoid re-fetching from Firestore for the same session.
  const localCache = React.useRef<Map<string, string>>(new Map());

  const translate = React.useCallback(
    async (text: string): Promise<string> => {
      if (!text || language === 'en') {
        return text;
      }
      
      const cacheKey = `${language}:${text}`;
      if (localCache.current.has(cacheKey)) {
        return localCache.current.get(cacheKey)!;
      }

      setIsTranslating(true); // Set loading state immediately
      try {
        if (!firestore) {
           console.warn("Firestore not available, falling back to API for translation.");
           const translated = await translateText({ text, targetLanguage: language });
           localCache.current.set(cacheKey, translated);
           return translated;
        }

        const sourceTextHash = await hashString(text);
        const translationsRef = collection(firestore, 'translations');
        const q = query(
            translationsRef, 
            where('sourceTextHash', '==', sourceTextHash),
            where('language', '==', language)
        );

        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
          const doc = querySnapshot.docs[0];
          const translated = doc.data().translatedText;
          localCache.current.set(cacheKey, translated);
          return translated;
        }
        
        // If not in Firestore, call the API
        const translatedFromAPI = await translateText({ text, targetLanguage: language });
        
        // Store the new translation in Firestore
        // Not awaiting this intentionally to return faster
        addDoc(translationsRef, {
            sourceTextHash: sourceTextHash,
            language: language,
            translatedText: translatedFromAPI
        }).catch(console.error);

        localCache.current.set(cacheKey, translatedFromAPI);
        return translatedFromAPI;

      } catch (error) {
        console.error('Translation failed:', error);
        return text; // Fallback to original text on error
      } finally {
        setIsTranslating(false);
      }
    },
    [language, firestore]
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
