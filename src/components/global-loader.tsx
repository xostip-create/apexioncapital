'use client';

import { useTranslation } from '@/context/translation-context';
import { Loader2 } from 'lucide-react';

export function GlobalLoader() {
  const { isTranslating } = useTranslation();

  if (!isTranslating) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="text-lg text-foreground">Translating...</p>
      </div>
    </div>
  );
}
