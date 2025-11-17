'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useTranslation } from '@/context/translation-context';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function EditUserPage({ params }: { params: { userId: string } }) {
  const { t } = useTranslation();
  
  // The data fetching logic that caused a persistent error has been removed as per your request.
  // This page is temporarily disabled until the data fetching can be correctly implemented.

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{t('Edit User')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-center">
            <p className="text-muted-foreground">
                The user editing feature is temporarily unavailable due to a technical issue that could not be resolved.
            </p>
            <Button asChild variant="link" className="px-0">
                <Link href="/admin-console">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  {t('Return to User Management')}
                </Link>
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
