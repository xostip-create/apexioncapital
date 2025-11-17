'use client';

import * as React from 'react';
import { AuthLayout } from '@/components/auth-layout';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useTranslation } from '@/context/translation-context';
import { faqs } from '@/lib/translations';

export default function HelpPage() {
  const { t } = useTranslation();

  return (
    <AuthLayout>
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>{t('Help & Support')}</CardTitle>
            <CardDescription>
              {t('Find answers to frequently asked questions about ApexionCapital.')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq) => (
                <AccordionItem value={faq.id} key={faq.id}>
                  <AccordionTrigger>{t(faq.question)}</AccordionTrigger>
                  <AccordionContent>{t(faq.answer)}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </AuthLayout>
  );
}
