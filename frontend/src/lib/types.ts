export type Farmer = {
  id: number;
  farmerCode: string;
  name: string;
  village: string;
  phone: string;
  status: 'ACTIVE' | 'INACTIVE';
  joinDate: string;
  address: string;
};

export type MilkCollectionEntry = {
  id: number;
  date: string;
  farmerId?: number;
  farmerCode: string;
  farmerName: string;
  type: 'COW' | 'BUFFALO' | 'GOAT' | 'MIXED';
  quantity: number;
  fat: number;
  rate: number;
  totalAmount: number;
  status: 'PAID' | 'PENDING';
};

export type MilkAdjustmentEntry = {
  id: number;
  date: string;
  type: 'COW' | 'BUFFALO';
  quantity: number;
  reason: string;
};

export type Employee = {
  id: number;
  employeeCode: string;
  name: string;
  phone: string;
  address: string;
  role: string;
  joinDate: string;
  salary: number;
  status: 'ACTIVE' | 'INACTIVE';
};
