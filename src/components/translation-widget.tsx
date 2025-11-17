'use client';

import { useEffect } from 'react';
import { Languages } from 'lucide-react';

const GoogleTranslateWidget = () => {
  useEffect(() => {
    // Check if the script already exists
    if (document.getElementById('google-translate-script')) {
      return;
    }

    // Add the Google Translate script to the head
    const addScript = document.createElement('script');
    addScript.id = 'google-translate-script';
    addScript.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    document.body.appendChild(addScript);

    // Define the initialization function
    (window as any).googleTranslateElementInit = () => {
      new (window as any).google.translate.TranslateElement(
        {
          pageLanguage: 'en',
          includedLanguages: 'en,es,nl,fr,ar',
          layout: (window as any).google.translate.TranslateElement.InlineLayout.SIMPLE,
          autoDisplay: false,
        },
        'google_translate_element'
      );
    };

    // Style the widget to match the site's dark theme
    const style = document.createElement('style');
    style.innerHTML = `
      .goog-te-gadget-simple {
        background-color: transparent !important;
        border: 1px solid hsl(var(--border)) !important;
        padding: 0.5rem !important;
        border-radius: var(--radius) !important;
        cursor: pointer;
      }
      .goog-te-gadget-simple .goog-te-menu-value {
        color: hsl(var(--foreground)) !important;
        font-weight: 500;
      }
      .goog-te-gadget-simple .goog-te-menu-value span {
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }
       .goog-te-gadget-icon {
        display: none;
      }
      body > .skiptranslate {
        display: none !important;
      }
      .goog-tooltip {
        display: none !important;
      }
      .goog-tooltip:hover {
        display: none !important;
      }
      .goog-text-highlight {
        background-color: transparent !important;
        box-shadow: none !important;
        border: none !important;
      }
      #goog-gt-tt {
        display: none !important;
      }
    `;
    document.head.appendChild(style);

  }, []);

  return (
    <div className="flex items-center justify-end px-4 md:px-6 py-2 border-b">
        <div id="google_translate_element"></div>
    </div>
  );
};

export default GoogleTranslateWidget;
