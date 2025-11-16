"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import * as React from "react";
import { UserProfile } from "./user-table";


const formSchema = z.object({
  type: z.enum(["increase", "decrease"], {
    required_error: "You need to select an adjustment type.",
  }),
  amount: z.coerce.number().positive({ message: "Amount must be positive." }),
});

type BalanceAdjustmentDialogProps = {
  user: UserProfile | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onBalanceUpdate: (userId: string, newBalance: number) => void;
};

export function BalanceAdjustmentDialog({ user, open, onOpenChange, onBalanceUpdate }: BalanceAdjustmentDialogProps) {
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      amount: 0,
      type: 'increase',
    }
  });

  React.useEffect(() => {
    if (open) {
      form.reset({
        type: "increase",
        amount: 0,
      });
    }
  }, [open, form]);


  function onSubmit(values: z.infer<typeof formSchema>) {
    if (!user) return;
    
    const currentBalance = user.balance;
    const adjustmentAmount = values.amount;
    const newBalance = values.type === 'increase' 
      ? currentBalance + adjustmentAmount 
      : currentBalance - adjustmentAmount;

    onBalanceUpdate(user.id, newBalance);

    toast({
      title: "Balance Updated",
      description: `${user.name}'s balance has been adjusted to ${new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(newBalance)}.`,
    });
    onOpenChange(false);
  }
  
  if (!user) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Adjust Balance</DialogTitle>
          <DialogDescription>
            Increase or decrease the account balance for {user.name}.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Adjustment Type</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex space-x-4"
                    >
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="increase" />
                        </FormControl>
                        <FormLabel className="font-normal">Increase</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="decrease" />
                        </FormControl>
                        <FormLabel className="font-normal">Decrease</FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Amount</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 1000.00" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="button" variant="secondary" onClick={() => onOpenChange(false)}>Cancel</Button>
              <Button type="submit">Apply Adjustment</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}