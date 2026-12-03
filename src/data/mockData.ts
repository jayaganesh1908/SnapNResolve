import { Category, Status, StatusHistory, Urgency, User } from '../types';

export interface MockUserRecord extends User {
  password: string;
}

export interface MockTechnicianRecord {
  id: number;
  name: string;
  department: Category;
  phone: string | null;
  is_active: boolean;
}

export interface MockComplaintRecord {
  id: number;
  description: string;
  building: string;
  spot: string | null;
  latitude: number | null;
  longitude: number | null;
  photo_url: string | null;
  category: Category;
  category_confidence: number;
  urgency: Urgency;
  urgency_score: number;
  ai_reasons: string[];
  ai_source: 'ml' | 'keyword';
  duplicate_of: number | null;
  status: Status;
  technician_id: number | null;
  proof_photo_url: string | null;
  admin_note: string | null;
  upvoter_ids: number[];
  base_upvotes: number;
  reporter_id: number;
  reporter_name: string;
  created_at: string;
  assigned_at: string | null;
  resolved_at: string | null;
  history: StatusHistory[];
}


function hoursAgo(hours: number): string {
  return new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
}

export const INITIAL_USERS: MockUserRecord[] = [
  {
    id: 1,
    full_name: 'Ravi Teja',
    email: 'ravi@demo.com',
    role: 'user',
    password: 'demo1234',
  },
  {
    id: 2,
    full_name: 'Admin Office',
    email: 'admin@demo.com',
    role: 'admin',
    password: 'demo1234',
  },
];

export const INITIAL_TECHNICIANS: MockTechnicianRecord[] = [
  {
    id: 1,
    name: 'Ramesh Kumar',
    department: 'Electrical',
    phone: '9000000001',
    is_active: true,
  },
  {
    id: 2,
    name: 'Srinivas Rao',
    department: 'Plumbing',
    phone: '9000000002',
    is_active: true,
  },
  {
    id: 3,
    name: 'Anil Varma',
    department: 'IT Hardware',
    phone: '9000000003',
    is_active: true,
  },
  {
    id: 4,
    name: 'Lakshmi Devi',
    department: 'Sanitation',
    phone: '9000000004',
    is_active: true,
  },
  {
    id: 5,
    name: 'Mahesh Goud',
    department: 'Maintenance',
    phone: '9000000005',
    is_active: true,
  },
];

export const INITIAL_COMPLAINTS: MockComplaintRecord[] = [
  
];
