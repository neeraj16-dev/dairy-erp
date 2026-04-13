"use client";

import React from "react";
import { format } from "date-fns";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Employee } from "@/lib/types";

interface ViewEmployeeDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  employee: Employee | null;
}

export function ViewEmployeeDialog({
  isOpen,
  onOpenChange,
  employee,
}: ViewEmployeeDialogProps) {
  if (!employee) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Employee Details</DialogTitle>
        </DialogHeader>
        <div className="space-y-6 py-4">
          <div className="flex justify-between items-center bg-muted/50 p-4 rounded-lg">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Emp Code</p>
              <p className="text-lg font-bold">{employee.employeeCode}</p>
            </div>
            <Badge
              variant={employee.status === "ACTIVE" ? "default" : "destructive"}
              className={
                employee.status === "ACTIVE"
                  ? "bg-success/20 text-success border-success/20"
                  : "bg-destructive/20 text-destructive border-destructive/20"
              }
            >
              {employee.status}
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-y-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Name</p>
              <p>{employee.name}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Phone</p>
              <p>{employee.phone}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Role</p>
              <p>{employee.role}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Salary</p>
              <p>₹{employee.salary.toLocaleString('en-IN')}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Join Date</p>
              <p>{employee.joinDate}</p>
            </div>
          </div>

          <div>
             <p className="text-sm font-medium text-muted-foreground">Address</p>
             <p className="mt-1 bg-muted/30 p-3 rounded-md">{employee.address}</p>
          </div>
        </div>
        <div className="flex justify-end">
          <DialogClose asChild>
            <Button variant="outline">Close</Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
