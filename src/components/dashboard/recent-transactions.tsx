import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { recentTransactions } from "@/lib/data"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { formatCurrency } from "@/lib/utils"
import { ArrowDownLeft, ArrowUpRight } from "lucide-react"

export function RecentTransactions() {
  return (
    <div className="space-y-6">
      {recentTransactions.map((transaction, index) => (
        <div key={transaction.id} className="flex items-center">
          <Avatar className="h-9 w-9">
             <AvatarImage 
                src={PlaceHolderImages.find(p => p.id === transaction.avatarId)?.imageUrl} 
                alt="Avatar"
                data-ai-hint={PlaceHolderImages.find(p => p.id === transaction.avatarId)?.imageHint}
              />
            <AvatarFallback>{transaction.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="ml-4 space-y-1 overflow-hidden">
            <p className="text-sm font-medium leading-none truncate">{transaction.name}</p>
            <p className="text-sm text-muted-foreground truncate">{transaction.email}</p>
          </div>
          <div className="ml-auto font-medium flex items-center gap-2 flex-wrap justify-end">
            {transaction.type === 'deposit' ? <ArrowUpRight className="h-4 w-4 text-accent" /> : <ArrowDownLeft className="h-4 w-4 text-destructive" />}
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
