'use client';

import * as React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useTranslation } from '@/context/translation-context';
import { Languages } from 'lucide-react';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'nl', name: 'Nederlands' },
  { code: 'ar', name: 'العربية' },
];

export function LanguageSelector() {
  const { language, setLanguage } = useTranslation();

  return (
    <div className="w-[160px]">
      <Select value={language} onValueChange={(value) => setLanguage(value as 'en' | 'es' | 'fr' | 'nl' | 'ar')}>
        <SelectTrigger>
          <div className="flex items-center gap-2">
            <Languages className="h-4 w-4" />
            <SelectValue placeholder="Select language" />
          </div>
        </SelectTrigger>
        <SelectContent>
          {languages.map((lang) => (
            <SelectItem key={lang.code} value={lang.code}>
              {lang.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
