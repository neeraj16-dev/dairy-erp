"use client";

import { API_BASE_URL } from "@/lib/api";
import React, { useState, useEffect } from "react";
import { Plus, Search, MoreHorizontal, Pencil, UserCheck, UserX, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { EmployeeDialog } from "@/components/app/employee-dialog";
import { ViewEmployeeDialog } from "@/components/app/view-employee-dialog";
import type { Employee } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

export default function EmployeesPage() {
  const { toast } = useToast();
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [totalElements, setTotalElements] = useState(0);
  
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedViewEmployee, setSelectedViewEmployee] = useState<Employee | null>(null);

  const ITEMS_PER_PAGE = 10;

  const fetchEmployees = async () => {
    try {
      const token = localStorage.getItem("token");
      const url = new URL(`${API_BASE_URL}/api/employees`);
      url.searchParams.append("page", currentPage.toString());
      url.searchParams.append("size", ITEMS_PER_PAGE.toString());
      if (searchTerm) {
        url.searchParams.append("search", searchTerm);
      }

      const res = await fetch(url.toString(), {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        const data = await res.json();
        // Handle paginated response or flat array fallback
        if (data && Array.isArray(data.content)) {
          setEmployees(data.content);
          setTotalElements(data.totalElements || data.content.length);
          setTotalPages(data.totalPages || Math.ceil((data.totalElements || data.content.length) / ITEMS_PER_PAGE));
        } else if (Array.isArray(data)) {
          setEmployees(data);
          setTotalElements(data.length);
          setTotalPages(Math.ceil(data.length / ITEMS_PER_PAGE));
        } else if (data && Array.isArray(data.data)) {
          setEmployees(data.data);
          setTotalElements(data.total || data.data.length);
          setTotalPages(Math.ceil((data.total || data.data.length) / ITEMS_PER_PAGE));
        }
      }
    } catch (error) {
      console.error("Failed to fetch employees:", error);
    }
  };

  useEffect(() => {
    setCurrentPage(0);
  }, [searchTerm]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchEmployees();
    }, 300);
    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, currentPage]);

  const handleAdd = () => {
    setSelectedEmployee(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (employee: Employee) => {
    setSelectedEmployee(employee);
    setIsDialogOpen(true);
  };

  const handleView = async (employee: Employee) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/api/employees/${employee.id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        const data = await res.json();
        setSelectedViewEmployee(data);
        setIsViewDialogOpen(true);
      } else {
        toast({
          title: "Error",
          description: "Failed to fetch employee details.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An expected error occurred while fetching details.",
        variant: "destructive",
      });
    }
  };

  const handleToggleStatus = async (employee: Employee) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/api/employees/${employee.id}/toggle-status`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        fetchEmployees();
        toast({
          title: "Success",
          description: `Employee status toggled successfully.`,
        });
      } else {
        const errorData = await res.json().catch(() => null);
        toast({
          title: "Error",
          description: errorData?.message || "Failed to toggle status.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      });
    }
  };

  const handleSave = async (employeeData: Omit<Employee, 'id' | 'employeeCode'>) => {
    try {
      const token = localStorage.getItem("token");
      const url = selectedEmployee
        ? `${API_BASE_URL}/api/employees/${selectedEmployee.id}`
        : `${API_BASE_URL}/api/employees`;

      const res = await fetch(url, {
        method: selectedEmployee ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(employeeData),
      });

      if (res.ok) {
        fetchEmployees();
        setIsDialogOpen(false);
        setSelectedEmployee(null);
        toast({
          title: "Success",
          description: `Employee ${selectedEmployee ? 'updated' : 'added'} successfully.`,
        });
      } else {
        const errorData = await res.json().catch(() => null);
        toast({
          title: "Error",
          description: errorData?.message || `Failed to ${selectedEmployee ? 'update' : 'add'} employee.`,
          variant: "destructive",
        });
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      });
    }
  };

  const onDialogOpenChange = (open: boolean) => {
    setIsDialogOpen(open);
    if (!open) {
      setSelectedEmployee(null);
    }
  };

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-foreground">Employees</h1>
        <Button onClick={handleAdd}>
          <Plus className="mr-2 h-4 w-4" /> Add Employee
        </Button>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search employees by name, code, phone, or role"
            className="w-full rounded-full bg-card pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <Card className="shadow-sm">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Emp Code</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Salary</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {employees.map((employee) => (
                <TableRow key={employee.id} className="hover:bg-muted/50">
                  <TableCell className="font-medium">{employee.employeeCode}</TableCell>
                  <TableCell>{employee.name}</TableCell>
                  <TableCell>{employee.phone}</TableCell>
                  <TableCell>{employee.role}</TableCell>
                  <TableCell>₹{employee.salary.toLocaleString('en-IN')}</TableCell>
                  <TableCell>
                    <Badge
                      variant={employee.status === "ACTIVE" ? "default" : "destructive"}
                      className={
                        employee.status === "ACTIVE"
                          ? "bg-success/20 text-success border-success/20 hover:bg-success/30"
                          : "bg-destructive/20 text-destructive border-destructive/20 hover:bg-destructive/30"
                      }
                    >
                      {employee.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu modal={false}>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleView(employee)}>
                          <Eye className="mr-2 h-4 w-4" />
                          View
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleEdit(employee)}>
                          <Pencil className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleToggleStatus(employee)}>
                          {employee.status === 'ACTIVE' ? (
                             <><UserX className="mr-2 h-4 w-4" /> Mark Inactive</>
                          ) : (
                             <><UserCheck className="mr-2 h-4 w-4" /> Mark Active</>
                          )}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
              {employees.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-6 text-muted-foreground">
                    No employees found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {totalElements > ITEMS_PER_PAGE && (
        <div className="flex items-center justify-between mt-4">
          <p className="text-sm text-muted-foreground">
            Showing {currentPage * ITEMS_PER_PAGE + 1} to {Math.min((currentPage + 1) * ITEMS_PER_PAGE, totalElements)} of {totalElements} entries
          </p>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
              disabled={currentPage === 0}
            >
              Previous
            </Button>
            <div className="text-sm font-medium">
              Page {currentPage + 1} of {totalPages}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={currentPage >= totalPages - 1}
            >
              Next
            </Button>
          </div>
        </div>
      )}

      <EmployeeDialog
        isOpen={isDialogOpen}
        onOpenChange={onDialogOpenChange}
        onSave={handleSave}
        employee={selectedEmployee}
      />

      <ViewEmployeeDialog
        isOpen={isViewDialogOpen}
        onOpenChange={setIsViewDialogOpen}
        employee={selectedViewEmployee}
      />
    </>
  );
}
