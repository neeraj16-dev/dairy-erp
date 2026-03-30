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

export type ProductStockEntry = {
  id: string;
  productName: 'Milk Packet' | 'Curd' | 'Paneer' | 'Ghee' | 'Butter';
  quantity: number;
  lastUpdated: string;
  milkTypeUsed: 'Cow' | 'Buffalo' | 'Mixed' | 'Other';
  milkQuantityUsed: number;
};
