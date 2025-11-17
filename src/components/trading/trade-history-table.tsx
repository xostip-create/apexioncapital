"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { formatCurrency } from "@/lib/utils"
import { ArrowDown, ArrowUp } from "lucide-react"
import { useCollection, useFirestore, useUser, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy, limit } from "firebase/firestore";
import { Skeleton } from "../ui/skeleton";
import { useTranslation } from "@/context/translation-context";

type Trade = {
  id: string;
  pair: string;
  type: 'Buy' | 'Sell';
  amount: number;
  price: number;
  timestamp: string;
  status: 'Filled' | 'Pending' | 'Cancelled';
}

export function TradeHistoryTable() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { t } = useTranslation();

  const tradesRef = useMemoFirebase(
    () => user ? collection(firestore, 'users', user.uid, 'trades') : null,
    [user, firestore]
  );
  const tradesQuery = useMemoFirebase(
    () => tradesRef ? query(tradesRef, orderBy("timestamp", "desc"), limit(20)) : null,
    [tradesRef]
  );
  const { data: tradeHistory, isLoading } = useCollection<Trade>(tradesQuery);

  if (isLoading) {
    return (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="whitespace-nowrap">{t('Pair')}</TableHead>
            <TableHead className="whitespace-nowrap">{t('Type')}</TableHead>
            <TableHead className="whitespace-nowrap">{t('Amount')}</TableHead>
            <TableHead className="whitespace-nowrap">{t('Price')}</TableHead>
            <TableHead className="whitespace-nowrap">{t('Timestamp')}</TableHead>
            <TableHead className="text-right whitespace-nowrap">{t('Status')}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.from({ length: 5 }).map((_, i) => (
            <TableRow key={i}>
              <TableCell><Skeleton className="h-4 w-20" /></TableCell>
              <TableCell><Skeleton className="h-4 w-12" /></TableCell>
              <TableCell><Skeleton className="h-4 w-16" /></TableCell>
              <TableCell><Skeleton className="h-4 w-20" /></TableCell>
              <TableCell><Skeleton className="h-4 w-32" /></TableCell>
              <TableCell className="text-right"><Skeleton className="h-6 w-16 ml-auto" /></TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  }

  if (!tradeHistory || tradeHistory.length === 0) {
    return (
      <div className="flex h-[150px] w-full items-center justify-center rounded-lg border border-dashed p-4 text-center">
        <p className="text-muted-foreground">{t('No recent trades. Your trade history will appear here.')}</p>
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
          <TableRow>
              <TableHead className="whitespace-nowrap">{t('Pair')}</TableHead>
              <TableHead className="whitespace-nowrap">{t('Type')}</TableHead>
              <TableHead className="whitespace-nowrap">{t('Amount')}</TableHead>
              <TableHead className="whitespace-nowrap">{t('Price')}</TableHead>
              <TableHead className="whitespace-nowrap">{t('Timestamp')}</TableHead>
              <TableHead className="text-right whitespace-nowrap">{t('Status')}</TableHead>
          </TableRow>
      </TableHeader>
      <TableBody>
          {tradeHistory.map(trade => (
              <TableRow key={trade.id}>
                  <TableCell className="font-medium whitespace-nowrap">{trade.pair}</TableCell>
                  <TableCell>
                      <div className={`flex items-center gap-2 ${trade.type === 'Buy' ? 'text-accent' : 'text-destructive'}`}>
                          {trade.type === 'Buy' ? <ArrowUp className="h-4 w-4"/> : <ArrowDown className="h-4 w-4"/>}
                          {t(trade.type)}
                      </div>
                  </TableCell>
                  <TableCell className="whitespace-nowrap">{trade.amount.toLocaleString()}</TableCell>
                  <TableCell className="whitespace-nowrap">{formatCurrency(trade.price)}</TableCell>
                  <TableCell className="whitespace-nowrap">{new Date(trade.timestamp).toLocaleString()}</TableCell>
                  <TableCell className="text-right whitespace-nowrap">
                      <Badge variant={trade.status === "Filled" ? "default" : "outline"}
                        className={trade.status === "Filled" ? "bg-accent/20 text-accent-foreground border-accent/20" : ""}
                      >
                      {t(trade.status)}
                      </Badge>
                  </TableCell>
              </TableRow>
          ))}
      </TableBody>
    </Table>
  )
}
