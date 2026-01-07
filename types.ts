
export type Status = 'active' | 'maintenance' | 'aging' | 'end-of-life' | 'review' | 'draft' | 'inactive' | 'sold';
export type UserRole = 'ADMIN' | 'STAFF' | 'MANAGER';

export interface Asset {
  id: string;
  name: string;
  qrCode: string;
  category: string;
  department: string;
  subDepartment?: string; // e.g., 'CSE', 'AIML' for B.Tech
  owner: string;
  status: Status;
  value: number;
  imageUrl?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  department: string;
  status: 'active' | 'inactive';
  lastActivity?: string;
}

export interface AuthUser {
  name: string;
  email: string;
  role: UserRole;
  initials: string;
  department: string;
  phone: string;
  avatar: string;
}

export interface ReportItem extends Asset {
  purchaseCost: number;
  currentValue: number;
  depreciation: number;
}

export interface WorkflowPrototype {
  id: string;
  name: string;
  description: string;
  category: string;
  author: string;
  version: string;
  nodes: number;
  status: Status;
  /* Added department property to fix type errors in constants and components */
  department: string;
}

export interface Notification {
  id: string;
  message: string;
  time: string;
  type: 'alert' | 'success' | 'info';
}

export interface AuditLog {
  user: string;
  action: string;
  target: string;
  timestamp: string;
}
