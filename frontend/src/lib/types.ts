export type Farmer = {
  id: string;
  code: string;
  name: string;
  village: string;
  phone: string;
  status: 'Active' | 'Inactive';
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

export type ProductStockEntry = {
  id: string;
  productName: 'Milk Packet' | 'Curd' | 'Paneer' | 'Ghee' | 'Butter';
  quantity: number;
  lastUpdated: string;
  milkTypeUsed: 'Cow' | 'Buffalo' | 'Mixed' | 'Other';
  milkQuantityUsed: number;
};
