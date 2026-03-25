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
import type { ProductStockEntry } from "@/lib/types";

const formSchema = z.object({
  productName: z.enum(['Milk Packet', 'Curd', 'Paneer', 'Ghee', 'Butter']),
  milkTypeUsed: z.enum(['Cow', 'Buffalo', 'Mixed', 'Other']),
  milkQuantityUsed: z.coerce.number().min(0.1, "Milk quantity must be positive"),
  productQuantityAdded: z.coerce.number().min(0.1, "Product quantity must be positive"),
  date: z.date({ required_error: "Date is required." }),
});

type ProductStockFormValues = z.infer<typeof formSchema>;

interface ProductStockDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (entry: Omit<ProductStockEntry, 'id'>) => void;
  entry: ProductStockEntry | null;
}

export function ProductStockDialog({
  isOpen,
  onOpenChange,
  onSave,
  entry,
}: ProductStockDialogProps) {
  const form = useForm<ProductStockFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      productName: 'Milk Packet',
      milkTypeUsed: 'Cow',
      milkQuantityUsed: 0,
      productQuantityAdded: 0,
    },
  });

  useEffect(() => {
    if (isOpen) {
      if (entry) {
        form.reset({
          productName: entry.productName,
          milkTypeUsed: entry.milkTypeUsed,
          milkQuantityUsed: entry.milkQuantityUsed,
          productQuantityAdded: entry.quantity,
          date: new Date(entry.lastUpdated),
        });
      } else {
        form.reset({
          productName: 'Milk Packet',
          milkTypeUsed: 'Cow',
          milkQuantityUsed: 0,
          productQuantityAdded: 0,
          date: new Date(),
        });
      }
    }
  }, [entry, form, isOpen]);

  const onSubmit = (data: ProductStockFormValues) => {
    onSave({
      productName: data.productName,
      quantity: data.productQuantityAdded,
      lastUpdated: format(data.date, "yyyy-MM-dd"),
      milkTypeUsed: data.milkTypeUsed,
      milkQuantityUsed: data.milkQuantityUsed,
    });
  };

  const productOptions = ['Milk Packet', 'Curd', 'Paneer', 'Ghee', 'Butter'];
  const milkTypeOptions = ['Cow', 'Buffalo', 'Mixed', 'Other'];

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" onOpenAutoFocus={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle>{entry ? "Edit Product Stock" : "Add Product Stock"}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
            <FormField
              control={form.control}
              name="productName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product</FormLabel>
                  <Select modal={false} onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a product" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {productOptions.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="milkTypeUsed"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Milk Type Used</FormLabel>
                    <Select modal={false} onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {milkTypeOptions.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="milkQuantityUsed"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Milk Used (Liters)</FormLabel>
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
              name="productQuantityAdded"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product Quantity Added</FormLabel>
                  <FormControl>
                    <Input type="number" step="1" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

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
                          {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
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

            <DialogFooter className="pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
              <Button type="submit">Save</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
