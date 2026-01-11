
export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER'
}

export interface User {
  id: string;
  userId: string;
  email?: string;
  password?: string;
  role: UserRole;
  name: string;
}

export interface StockItem {
  id: string;
  itemName: string;
  color?: string;
  location: string;
  currentQty: number;
  unit: string;
}

export type TransactionType = 'RECEIVE' | 'ISSUE';

export interface Transaction {
  id: string;
  type: TransactionType;
  itemName: string;
  slNo: string;
  challanNo?: string;
  color?: string;
  supplierName: string;
  date: string;
  quantity: number;
  unit: string;
  location: string;
  issuedTo?: string;
  issuedToDesignation?: string;
  issuedToContact?: string;
  purpose?: string;
  issuedBy?: string;
  issuedByDesignation?: string;
  issuedByStaffId?: string;
  issuedByContact?: string;
  receivedBy?: string;
  receivedByDesignation?: string;
  receivedByStaffId?: string;
  timestamp: number;
}
