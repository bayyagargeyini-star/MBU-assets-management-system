
import React from 'react';
import { 
  LayoutDashboard, 
  Box, 
  Workflow, 
  BarChart3, 
  Users, 
  Settings, 
  LogOut,
  Bell,
  Search,
  Plus,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  FileText,
  User as UserIcon,
  History,
  FolderOpen,
  Banknote,
  TrendingUp
} from 'lucide-react';
import { Asset, WorkflowPrototype, Notification, AuditLog, ReportItem, User, UserRole } from './types';

export const ASSETS_DATA: Asset[] = [
  // B.Tech Sub-divisions
  { id: 'QR-CSE-001', name: 'High-Perf Server R740', qrCode: 'QR-CSE-001', category: 'IT Equipment', department: 'B.Tech', subDepartment: 'CSE', owner: 'Lab Admin', status: 'active', value: 4500.00 },
  { id: 'QR-AIML-002', name: 'NVIDIA RTX Workstation', qrCode: 'QR-AIML-002', category: 'IT Equipment', department: 'B.Tech', subDepartment: 'AIML', owner: 'AI Research', status: 'active', value: 5200.00 },
  { id: 'QR-IT-003', name: 'Network Switch 48-Port', qrCode: 'QR-IT-003', category: 'Network Equipment', department: 'B.Tech', subDepartment: 'IT', owner: 'IT Dept Head', status: 'active', value: 1200.00 },
  { id: 'QR-DS-004', name: 'Data Storage Array 100TB', qrCode: 'QR-DS-004', category: 'IT Equipment', department: 'B.Tech', subDepartment: 'DS', owner: 'Data Lab', status: 'active', value: 8900.00 },
  { id: 'QR-CS-005', name: 'Cybersecurity Firewall', qrCode: 'QR-CS-005', category: 'Network Equipment', department: 'B.Tech', subDepartment: 'CS', owner: 'Security Team', status: 'active', value: 3400.00 },
  { id: 'QR-ECE-006', name: 'Digital Oscilloscope', qrCode: 'QR-ECE-006', category: 'Lab Equipment', department: 'B.Tech', subDepartment: 'ECE', owner: 'Electronics Lab', status: 'active', value: 2800.00 },
  { id: 'QR-EEE-007', name: 'Power Supply Unit 10kW', qrCode: 'QR-EEE-007', category: 'Power Equipment', department: 'B.Tech', subDepartment: 'EEE', owner: 'Electrical Lab', status: 'maintenance', value: 1500.00 },
  { id: 'QR-EIE-008', name: 'Control Systems Trainer', qrCode: 'QR-EIE-008', category: 'Lab Equipment', department: 'B.Tech', subDepartment: 'EIE', owner: 'Instr Lab', status: 'active', value: 3100.00 },
  
  // Pharmacy
  { id: 'QR-PHA-001', name: 'Cold Storage Unit V2', qrCode: 'QR-PHA-001', category: 'Medical Equipment', department: 'Pharmacy', owner: 'Dr. Emily Rose', status: 'active', value: 4500.00 },
  { id: 'QR-PHA-002', name: 'Automated Pill Counter', qrCode: 'QR-PHA-002', category: 'Laboratory', department: 'Pharmacy', owner: 'Pharma Ops', status: 'maintenance', value: 1200.00 },
  { id: 'QR-PHA-003', name: 'Digital Microscope XL', qrCode: 'QR-PHA-003', category: 'Medical Equipment', department: 'Pharmacy', owner: 'Research Lab', status: 'active', value: 2100.00 },

  // Agriculture
  { id: 'QR-AGR-001', name: 'Smart Irrigation Controller', qrCode: 'QR-AGR-001', category: 'Field Equipment', department: 'Agriculture', owner: 'Farm Manager', status: 'active', value: 3200.00 },
  { id: 'QR-AGR-002', name: 'Soil PH Sensor Array', qrCode: 'QR-AGR-002', category: 'Monitoring', department: 'Agriculture', owner: 'Field Team', status: 'active', value: 850.00 },
  { id: 'QR-AGR-003', name: 'John Deere Autonomous Drone', qrCode: 'QR-AGR-003', category: 'Field Equipment', department: 'Agriculture', owner: 'Aero Ops', status: 'aging', value: 15400.00 },
];

export const USERS_DATA: User[] = [
  { id: 'USR-001', name: 'Bhavana', email: 'bhavana@mbu.asia', phone: '+1 (555) 123-4567', role: 'ADMIN', department: 'B.Tech', status: 'active' },
  { id: 'USR-002', name: 'Sarah Mitchell', email: 's.mitchell@mbu.asia', phone: '+1 (555) 987-6543', role: 'MANAGER', department: 'Pharmacy', status: 'active' },
  { id: 'USR-003', name: 'Michael Chen', email: 'm.chen@mbu.asia', phone: '+1 (555) 456-7890', role: 'STAFF', department: 'Agriculture', status: 'active', lastActivity: 'Login: May 20, 2024 - 10:45 AM' },
];

export const REPORTS_DATA: ReportItem[] = ASSETS_DATA.map(asset => ({
  ...asset,
  purchaseCost: asset.value * 1.2,
  currentValue: asset.value,
  depreciation: -(asset.value * 0.2)
}));

export const WORKFLOWS_DATA: WorkflowPrototype[] = [
  // B.Tech Workflows
  { id: 'WF-BT-001', name: 'Lab Inventory Audit', description: 'Semi-automated verification of B.Tech department specialized lab hardware.', category: 'Audit', department: 'B.Tech', author: 'John Anderson', version: '1.2', nodes: 8, status: 'active' },
  { id: 'WF-BT-002', name: 'GPU Resource Scheduler', description: 'Approval chain for utilizing high-performance server clusters for AIML research.', category: 'Resource Mgmt', department: 'B.Tech', author: 'Sarah Mitchell', version: '2.0', nodes: 6, status: 'active' },
  
  // Pharmacy Workflows
  { id: 'WF-PH-001', name: 'Cold Chain Alert Logic', description: 'Emergency triggers for medical storage unit temperature deviations.', category: 'Compliance', department: 'Pharmacy', author: 'Dr. Emily Rose', version: '3.1', nodes: 5, status: 'active' },
  { id: 'WF-PH-002', name: 'Narcotics Inventory Tracking', description: 'Strict approval workflow for controlled substance asset transfers.', category: 'Security', department: 'Pharmacy', author: 'Pharma Lead', version: '1.0', nodes: 12, status: 'review' },

  // Agriculture Workflows
  { id: 'WF-AG-001', name: 'Smart Irrigation Dispatch', description: 'Trigger-based workflow for activating farm equipment based on soil sensor arrays.', category: 'Field Automation', department: 'Agriculture', author: 'Michael Chen', version: '1.5', nodes: 7, status: 'active' },
  { id: 'WF-AG-002', name: 'Drone Flight Path Auth', description: 'Validation process for autonomous drone field monitoring assets.', category: 'Maintenance', department: 'Agriculture', author: 'Field Manager', version: '2.2', nodes: 4, status: 'active' },
];

/* Added NOTIFICATIONS_DATA export to fix import errors in Layout and Dashboard */
export const NOTIFICATIONS_DATA: Notification[] = [
  { id: '1', message: 'Maintenance due for server R740', time: '2h ago', type: 'alert' },
  { id: '2', message: 'New asset "NVIDIA RTX" added successfully', time: '5h ago', type: 'success' },
  { id: '3', message: 'Inventory audit scheduled for next week', time: '1d ago', type: 'info' },
];

/* Added AUDIT_LOGS_DATA export to fix import error in Settings */
export const AUDIT_LOGS_DATA: AuditLog[] = [
  { user: 'John Anderson', action: 'CREATED_ASSET', target: 'QR-CSE-001', timestamp: '2024-05-20 10:30' },
  { user: 'Sarah Mitchell', action: 'UPDATED_WORKFLOW', target: 'WF-BT-002', timestamp: '2024-05-19 14:45' },
  { user: 'Michael Chen', action: 'DELETED_ASSET', target: 'QR-AGR-003', timestamp: '2024-05-18 09:15' },
];

export interface NavItem {
  name: string;
  icon: any;
  path: string;
  roles: UserRole[];
}

export const NAV_ITEMS: NavItem[] = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', roles: ['ADMIN', 'STAFF', 'MANAGER'] },
  { name: 'Assets', icon: Box, path: '/assets', roles: ['ADMIN', 'STAFF', 'MANAGER'] },
  { name: 'Total Expenses', icon: Banknote, path: '/expenses', roles: ['ADMIN', 'MANAGER'] },
  { name: 'Sales', icon: TrendingUp, path: '/sales', roles: ['ADMIN', 'MANAGER'] },
  { name: 'Reports', icon: BarChart3, path: '/reports', roles: ['ADMIN', 'MANAGER'] },
  { name: 'Users', icon: Users, path: '/users', roles: ['ADMIN'] },
  { name: 'Settings', icon: Settings, path: '/settings', roles: ['ADMIN', 'STAFF', 'MANAGER'] },
];
