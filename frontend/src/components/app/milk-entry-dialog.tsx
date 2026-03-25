"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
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
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import type { Farmer, MilkCollectionEntry } from "@/lib/types";

const formSchema = z.object({
  farmerId: z.string().min(1, "Farmer is required"),
  date: z.date({ required_error: "Date is required." }),
  type: z.enum(["Cow", "Buffalo", "Goat", "Mixed"]),
  quantity: z.coerce.number().min(0.1, "Quantity must be positive"),
  fat: z.coerce.number().min(0, "Fat must be non-negative").max(10, "Fat seems too high"),
  status: z.enum(["Pending", "Paid"]),
});

type MilkEntryFormValues = z.infer<typeof formSchema>;

interface MilkEntryDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (entry: Omit<MilkCollectionEntry, 'id'>) => void;
  entry: MilkCollectionEntry | null;
  farmers: Farmer[];
}

const calculateRate = (fat: number) => {
    if (fat >= 7) return 42;
    if (fat >= 6) return 40;
    if (fat >= 5) return 38;
    if (fat >= 4) return 34;
    return 30;
}

export function MilkEntryDialog({
  isOpen,
  onOpenChange,
  onSave,
  entry,
  farmers,
}: MilkEntryDialogProps) {
  const form = useForm<MilkEntryFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      farmerId: "",
      quantity: 0,
      fat: 0,
      status: "Pending",
      type: "Cow",
    },
  });

  const watchedFat = form.watch("fat");
  const watchedQuantity = form.watch("quantity");
  const calculatedRate = calculateRate(watchedFat);
  const calculatedTotal = watchedQuantity * calculatedRate;


  useEffect(() => {
    if (isOpen) {
        if (entry) {
            form.reset({
                farmerId: entry.farmerId,
                date: new Date(entry.date),
                type: entry.type,
                quantity: entry.quantity,
                fat: entry.fat,
                status: entry.status,
            });
        } else {
            form.reset({
                farmerId: "",
                date: new Date(),
                type: "Cow",
                quantity: 0,
                fat: 0,
                status: "Pending",
            });
        }
    }
  }, [entry, form, isOpen]);

  const onSubmit = (data: MilkEntryFormValues) => {
    onSave({
      ...data,
      date: format(data.date, "yyyy-MM-dd"),
      rate: calculatedRate,
      total: calculatedTotal,
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" onOpenAutoFocus={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle>{entry ? "Edit Milk Entry" : "Add Milk Entry"}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="farmerId"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Farmer</FormLabel>
                        <Select modal={false} onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                            <SelectTrigger>
                            <SelectValue placeholder="Select a farmer" />
                            </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            {farmers.map(farmer => (
                            <SelectItem key={farmer.id} value={farmer.id}>{farmer.name} ({farmer.code})</SelectItem>
                            ))}
                        </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="type"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Milk Type</FormLabel>
                        <Select modal={false} onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                            <SelectTrigger>
                            <SelectValue placeholder="Select a type" />
                            </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            <SelectItem value="Cow">Cow</SelectItem>
                            <SelectItem value="Buffalo">Buffalo</SelectItem>
                            <SelectItem value="Goat">Goat</SelectItem>
                            <SelectItem value="Mixed">Mixed</SelectItem>
                        </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                    )}
                />
              </div>
               <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Date</FormLabel>
                    <Popover modal={false}>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {field.value ? (
                              format(field.value, "PPP")
                            ) : (
                              <span>Pick a date</span>
                            )}
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="quantity"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Quantity (Liters)</FormLabel>
                        <FormControl>
                        <Input type="number" step="0.1" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="fat"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Fat %</FormLabel>
                        <FormControl>
                        <Input type="number" step="0.1" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                 <FormItem>
                    <FormLabel>Rate</FormLabel>
                    <Input type="number" value={calculatedRate.toFixed(2)} readOnly className="bg-muted"/>
                </FormItem>
                <FormItem>
                    <FormLabel>Total Amount</FormLabel>
                    <Input type="number" value={calculatedTotal.toFixed(2)} readOnly className="bg-muted"/>
                </FormItem>
              </div>
               <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Status</FormLabel>
                    <Select modal={false} onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a status" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Pending">Pending</SelectItem>
                        <SelectItem value="Paid">Paid</SelectItem>
                      </SelectContent>
                    </Select>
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
              <Button type="submit">Save</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
