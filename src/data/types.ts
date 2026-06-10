export interface User {
  uid: string;
  email: string;
  display_name: string;
  role: 'admin' | 'hr' | 'manager' | 'employee';
  created_at: any; // Timestamp / Date / ISO string depending on context
  updated_at: any;
  last_login_at?: any;
  is_active: boolean;
}

export type EmploymentType = 'full_time' | 'part_time' | 'contractor' | 'intern';
export type EmploymentStatus = 'active' | 'on_leave' | 'terminated';
export type WorkMode = 'onsite' | 'remote' | 'hybrid';

export interface Employee {
  id?: string; // Firestore Doc ID
  employee_id: string; // e.g., EMP-0001
  first_name: string;
  last_name: string;
  preferred_name?: string;
  email: string;
  work_phone?: string;
  mobile_phone?: string;
  job_title: string;
  department_id: string; // ref to departments
  manager_id?: string; // ref to employee or user
  employment_type: EmploymentType;
  employment_status: EmploymentStatus;
  location?: string;
  office_site?: string;
  hire_date: any; // Date or Firestore Timestamp
  termination_date?: any;
  probation_end_date?: any;
  base_salary: number;
  currency: string;
  work_mode: WorkMode;
  tags?: string[];
  notes?: string;
  created_by?: string;
  updated_by?: string;
  created_at: any;
  updated_at: any;
}

export interface Department {
  id?: string; // Firestore Doc ID
  name: string;
  code: string;
  description?: string;
  head_id?: string; // ref employee
  is_active: boolean;
  sort_order?: number;
  created_at: any;
  updated_at: any;
}

export interface JobRole {
  id?: string; // Firestore Doc ID
  title: string;
  default_department_id?: string;
  description?: string;
  seniority_level?: string;
  is_active: boolean;
  created_at: any;
  updated_at: any;
}

export interface OrgSettings {
  id?: string; // Typically single doc org_settings
  org_id: string;
  company_name: string;
  default_timezone: string;
  default_currency: string;
  working_days: string[]; // e.g. ["Monday", "Tuesday", ...]
  hr_contact_email?: string;
  demo_banner_dismissed: boolean;
  created_at: any;
  updated_at: any;
}
