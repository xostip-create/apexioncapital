import { recentTransactions } from "@/lib/data"
import { formatCurrency } from "@/lib/utils"
import { ArrowDownLeft, ArrowUpRight } from "lucide-react"
import { useTranslation } from "@/context/translation-context";

export function RecentTransactions() {
  const { t } = useTranslation();

  if (!recentTransactions || recentTransactions.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        <p>{t('No recent transactions.')}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {recentTransactions.map((transaction) => (
        <div key={transaction.id} className="flex items-center">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted">
            {transaction.type === 'deposit' ? <ArrowUpRight className="h-5 w-5 text-muted-foreground" /> : <ArrowDownLeft className="h-5 w-5 text-muted-foreground" />}
          </div>
          <div className="ml-4 space-y-1 overflow-hidden">
            <p className="text-sm font-medium leading-none truncate">{transaction.name}</p>
            <p className="text-sm text-muted-foreground truncate">{transaction.email}</p>
          </div>
          <div className="ml-auto font-medium flex items-center gap-2 flex-wrap justify-end">
            <span className={`whitespace-nowrap ${transaction.type === 'deposit' ? 'text-accent' : 'text-destructive'}`}>
                {transaction.type === 'deposit' ? '+' : '-'}
                {formatCurrency(transaction.amount)}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}
