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
  id: string;
  date: string;
  farmerId: string;
  type: 'Cow' | 'Buffalo' | 'Goat' | 'Mixed';
  quantity: number;
  fat: number;
  rate: number;
  total: number;
  status: 'Paid' | 'Pending';
};

export type MilkAdjustmentEntry = {
  id: string;
  date: string;
  milkType: 'Cow' | 'Buffalo';
  quantityRemoved: number;
  reason: string;
};
