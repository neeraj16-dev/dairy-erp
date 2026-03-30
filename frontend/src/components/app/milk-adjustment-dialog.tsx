"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { MilkAdjustmentEntry } from "@/lib/types";

const formSchema = z.object({
  date: z.date({ required_error: "Date is required." }),
  milkType: z.enum(["Cow", "Buffalo"]),
  quantityRemoved: z.coerce.number().min(0.1, "Quantity must be greater than 0"),
  reason: z.string().min(3, "Reason is required"),
});

type MilkAdjustmentFormValues = z.infer<typeof formSchema>;

interface MilkAdjustmentDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (entry: Omit<MilkAdjustmentEntry, 'id'>) => void;
  entry: MilkAdjustmentEntry | null;
}

export function MilkAdjustmentDialog({
  isOpen,
  onOpenChange,
  onSave,
  entry,
}: MilkAdjustmentDialogProps) {
  const form = useForm<MilkAdjustmentFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      milkType: "Cow",
      quantityRemoved: 0,
      reason: "",
    },
  });

  useEffect(() => {
    if (isOpen) {
      if (entry) {
        form.reset({
          date: new Date(entry.date),
          milkType: entry.milkType,
          quantityRemoved: entry.quantityRemoved,
          reason: entry.reason,
        });
      } else {
        form.reset({
          date: new Date(),
          milkType: "Cow",
          quantityRemoved: 0,
          reason: "",
        });
      }
    }
  }, [entry, form, isOpen]);

  const onSubmit = (data: MilkAdjustmentFormValues) => {
    onSave({
      ...data,
      date: format(data.date, "yyyy-MM-dd"),
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{entry ? "Edit Adjustment" : "Adjust Stock (Remove)"}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
            <FormField
              control={form.control}
              name="milkType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Milk Type</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Cow">Cow</SelectItem>
                      <SelectItem value="Buffalo">Buffalo</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Date</FormLabel>
                    <FormControl>
                      <Input
                        type="date"
                        value={field.value ? format(field.value, 'yyyy-MM-dd') : ''}
                        onChange={(e) => field.onChange(e.target.value ? new Date(e.target.value) : undefined)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="quantityRemoved"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Remove Stock (Litres)</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.1" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <FormField
              control={form.control}
              name="reason"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Reason</FormLabel>
                  <FormControl>
                    <Textarea 
                       placeholder="E.g., Spoiled, Transferred, Personal Use" 
                       className="resize-none" 
                       {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter className="pt-4">
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </DialogClose>
              <Button type="submit" variant="destructive">{entry ? "Update" : "Remove Stock"}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
