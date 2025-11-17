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

const faqsContent = [
  {
    id: 'faq-1',
    question: 'What is ApexionCapital?',
    answer:
      'ApexionCapital is a hedge fund investment broker that uses smart quantitative models and high-frequency trading (HFT) strategies to profit from the Forex and crypto markets.',
  },
  {
    id: 'faq-2',
    question: 'How does ApexionCapital generate returns?',
    answer:
      'Our proprietary algorithms analyze market data to execute a high volume of trades, capitalizing on small price movements in the Forex and cryptocurrency markets to generate steady returns.',
  },
  {
    id: 'faq-3',
    question: 'What kind of returns can I expect?',
    answer:
      'We offer returns ranging from 100% to 233% after a 3-hour trading session. It is important to understand that these figures represent potential returns and all trading activities involve risk.',
  },
  {
    id: 'faq-4',
    question: 'Which markets do you trade in?',
    answer: 'We primarily focus on the Forex (foreign exchange) and cryptocurrency markets, which are known for their volatility and trading opportunities.',
  },
  {
    id: 'faq-5',
    question: 'How do I get started?',
    answer: 'To get started, simply sign up for an account, fund your balance, and our automated trading systems will handle the rest. You can monitor your performance from your dashboard.',
  },
  {
    id: 'faq-6',
    question: 'Is my investment secure?',
    answer: 'We employ advanced security measures to protect your account and data. However, like all investments, trading involves risk. We encourage you to invest responsibly.',
  },
];

function TranslatedText({ text }: { text: string }) {
  const { translate, language, setIsTranslating } = useTranslation();
  const [translatedText, setTranslatedText] = React.useState(text);

  React.useEffect(() => {
    let isMounted = true;
    
    const translateText = async () => {
      if (language === 'en') {
        if (isMounted) setTranslatedText(text);
        return;
      }
      setIsTranslating(true);
      const t = await translate(text);
      if (isMounted) {
        setTranslatedText(t);
      }
       setIsTranslating(false);
    };

    translateText();

    return () => {
      isMounted = false;
    };
  }, [text, language, translate, setIsTranslating]);

  return <>{translatedText}</>;
}

export default function HelpPage() {
  return (
    <AuthLayout>
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle><TranslatedText text="Help & Support" /></CardTitle>
            <CardDescription>
              <TranslatedText text="Find answers to frequently asked questions about ApexionCapital." />
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {faqsContent.map((faq) => (
                <AccordionItem value={faq.id} key={faq.id}>
                  <AccordionTrigger><TranslatedText text={faq.question} /></AccordionTrigger>
                  <AccordionContent><TranslatedText text={faq.answer} /></AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </AuthLayout>
  );
}
