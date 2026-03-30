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
  id: string;
  date: string;
  milkType: 'Cow' | 'Buffalo';
  quantityRemoved: number;
  reason: string;
};
