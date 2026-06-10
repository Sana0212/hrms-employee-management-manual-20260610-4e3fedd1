import { getAdminFirestore } from '@/lib/firebase/admin';
import { appCollection } from '@/lib/firebase/collections';
import { Timestamp } from 'firebase-admin/firestore';

// Helper to convert Firestore timestamp to JS Date or ISO string if needed
export function convertTimestamps<T>(obj: any): T {
  if (!obj) return obj;
  const copy = { ...obj };
  for (const key of Object.keys(copy)) {
    if (copy[key] instanceof Timestamp) {
      copy[key] = copy[key].toDate();
    } else if (copy[key] && typeof copy[key] === 'object') {
      if (typeof copy[key].toDate === 'function') {
        copy[key] = copy[key].toDate();
      } else if (Array.isArray(copy[key])) {
        copy[key] = copy[key].map((item: any) =>
          item && typeof item === 'object' ? convertTimestamps(item) : item,
        );
      } else {
        copy[key] = convertTimestamps(copy[key]);
      }
    }
  }
  return copy as T;
}

// Interfaces
export interface DbUser {
  id: string;
  uid: string;
  email: string;
  display_name: string;
  role: 'admin' | 'hr' | 'manager' | 'employee';
  created_at: Date;
  updated_at: Date;
  last_login_at?: Date | null;
  is_active: boolean;
}

export interface DbEmployee {
  id: string;
  employee_id: string;
  first_name: string;
  last_name: string;
  preferred_name?: string;
  email: string;
  work_phone?: string;
  mobile_phone?: string;
  job_title: string;
  department_id: string;
  manager_id?: string;
  employment_type: 'full_time' | 'part_time' | 'contractor' | 'intern';
  employment_status: 'active' | 'on_leave' | 'terminated';
  location?: string;
  office_site?: string;
  hire_date: Date;
  termination_date?: Date | null;
  probation_end_date?: Date | null;
  base_salary: number;
  currency: string;
  work_mode: 'onsite' | 'remote' | 'hybrid';
  tags?: string[];
  notes?: string;
  created_by?: string;
  updated_by?: string;
  created_at: Date;
  updated_at: Date;
}

export interface DbDepartment {
  id: string;
  name: string;
  code: string;
  description?: string;
  head_id?: string;
  is_active: boolean;
  sort_order?: number;
  created_at: Date;
  updated_at: Date;
}

export interface DbJobRole {
  id: string;
  title: string;
  default_department_id?: string;
  description?: string;
  seniority_level?: string;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface DbOrgSettings {
  id: string;
  org_id: string;
  company_name: string;
  default_timezone: string;
  default_currency: string;
  working_days: string[];
  hr_contact_email?: string;
  demo_banner_dismissed: boolean;
  created_at: Date;
  updated_at: Date;
}

// --- USERS READ HELPERS ---
export async function getUsers(): Promise<DbUser[]> {
  const db = getAdminFirestore();
  const snapshot = await appCollection(db, 'users').get();
  return snapshot.docs.map(doc => convertTimestamps<DbUser>({ id: doc.id, ...doc.data() }));
}

export async function getUserById(id: string): Promise<DbUser | null> {
  const db = getAdminFirestore();
  const doc = await appCollection(db, 'users').doc(id).get();
  if (!doc.exists) return null;
  return convertTimestamps<DbUser>({ id: doc.id, ...doc.data() });
}

export async function getUserByUid(uid: string): Promise<DbUser | null> {
  const db = getAdminFirestore();
  const snapshot = await appCollection(db, 'users').where('uid', '==', uid).limit(1).get();
  if (snapshot.empty) return null;
  const doc = snapshot.docs[0];
  return convertTimestamps<DbUser>({ id: doc.id, ...doc.data() });
}

// --- EMPLOYEES READ HELPERS ---
export interface EmployeesFilter {
  query?: string;
  department_id?: string;
  employment_status?: string;
}

export async function getEmployees(filters?: EmployeesFilter): Promise<DbEmployee[]> {
  const db = getAdminFirestore();
  let query: any = appCollection(db, 'employees');

  if (filters?.department_id) {
    query = query.where('department_id', '==', filters.department_id);
  }

  if (filters?.employment_status) {
    query = query.where('employment_status', '==', filters.employment_status);
  }

  const snapshot = await query.get();
  let results = snapshot.docs.map((doc: any) => convertTimestamps<DbEmployee>({ id: doc.id, ...doc.data() }));

  if (filters?.query) {
    const q = filters.query.toLowerCase();
    results = results.filter((emp: DbEmployee) => {
      const first = emp.first_name?.toLowerCase() || '';
      const last = emp.last_name?.toLowerCase() || '';
      const email = emp.email?.toLowerCase() || '';
      const preferred = emp.preferred_name?.toLowerCase() || '';
      const idStr = emp.employee_id?.toLowerCase() || '';
      const title = emp.job_title?.toLowerCase() || '';
      return (
        first.includes(q) ||
        last.includes(q) ||
        email.includes(q) ||
        preferred.includes(q) ||
        idStr.includes(q) ||
        title.includes(q)
      );
    });
  }

  return results;
}

export async function getEmployeeById(id: string): Promise<DbEmployee | null> {
  const db = getAdminFirestore();
  const doc = await appCollection(db, 'employees').doc(id).get();
  if (!doc.exists) return null;
  return convertTimestamps<DbEmployee>({ id: doc.id, ...doc.data() });
}

// --- DEPARTMENTS READ HELPERS ---
export async function getDepartments(onlyActive = false): Promise<DbDepartment[]> {
  const db = getAdminFirestore();
  let query: any = appCollection(db, 'departments');
  if (onlyActive) {
    query = query.where('is_active', '==', true);
  }
  const snapshot = await query.get();
  const depts = snapshot.docs.map((doc: any) => convertTimestamps<DbDepartment>({ id: doc.id, ...doc.data() }));
  return depts.sort((a: DbDepartment, b: DbDepartment) => (a.sort_order || 0) - (b.sort_order || 0));
}

export async function getDepartmentById(id: string): Promise<DbDepartment | null> {
  const db = getAdminFirestore();
  const doc = await appCollection(db, 'departments').doc(id).get();
  if (!doc.exists) return null;
  return convertTimestamps<DbDepartment>({ id: doc.id, ...doc.data() });
}

// --- JOB ROLES READ HELPERS ---
export async function getJobRoles(onlyActive = false): Promise<DbJobRole[]> {
  const db = getAdminFirestore();
  let query: any = appCollection(db, 'job_roles');
  if (onlyActive) {
    query = query.where('is_active', '==', true);
  }
  const snapshot = await query.get();
  return snapshot.docs.map((doc: any) => convertTimestamps<DbJobRole>({ id: doc.id, ...doc.data() }));
}

export async function getJobRoleById(id: string): Promise<DbJobRole | null> {
  const db = getAdminFirestore();
  const doc = await appCollection(db, 'job_roles').doc(id).get();
  if (!doc.exists) return null;
  return convertTimestamps<DbJobRole>({ id: doc.id, ...doc.data() });
}

// --- ORG SETTINGS READ HELPERS ---
export async function getOrgSettings(): Promise<DbOrgSettings | null> {
  const db = getAdminFirestore();
  const snapshot = await appCollection(db, 'org_settings').limit(1).get();
  if (snapshot.empty) return null;
  const doc = snapshot.docs[0];
  return convertTimestamps<DbOrgSettings>({ id: doc.id, ...doc.data() });
}

// --- DASHBOARD SUMMARY ---
export interface DashboardSummary {
  totalHeadcount: number;
  activeHeadcount: number;
  onLeaveHeadcount: number;
  terminatedHeadcount: number;
  newHiresThisMonth: number;
  byDepartment: { [deptId: string]: { name: string; count: number } };
  byWorkMode: { [mode: string]: number };
}

export async function getDashboardSummary(): Promise<DashboardSummary> {
  const employees = await getEmployees();
  const departments = await getDepartments();
  const deptMap = new Map(departments.map(d => [d.id, d.name]));

  let active = 0;
  let onLeave = 0;
  let terminated = 0;
  let newHires = 0;

  const thresholdDate = new Date();
  thresholdDate.setDate(1); // Beginning of current month
  thresholdDate.setHours(0, 0, 0, 0);

  const byDepartment: { [deptId: string]: { name: string; count: number } } = {};
  const byWorkMode: { [mode: string]: number } = {};

  for (const emp of employees) {
    if (emp.employment_status === 'active') {
      active++;
    } else if (emp.employment_status === 'on_leave') {
      onLeave++;
    } else if (emp.employment_status === 'terminated') {
      terminated++;
    }

    if (emp.hire_date && new Date(emp.hire_date) >= thresholdDate) {
      newHires++;
    }

    if (emp.department_id) {
      const dName = deptMap.get(emp.department_id) || 'Unknown';
      if (!byDepartment[emp.department_id]) {
        byDepartment[emp.department_id] = { name: dName, count: 0 };
      }
      byDepartment[emp.department_id].count++;
    }

    if (emp.work_mode) {
      byWorkMode[emp.work_mode] = (byWorkMode[emp.work_mode] || 0) + 1;
    }
  }

  return {
    totalHeadcount: employees.length,
    activeHeadcount: active,
    onLeaveHeadcount: onLeave,
    terminatedHeadcount: terminated,
    newHiresThisMonth: newHires,
    byDepartment,
    byWorkMode,
  };
}
