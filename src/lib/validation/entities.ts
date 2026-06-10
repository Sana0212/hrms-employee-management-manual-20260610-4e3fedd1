import { z } from 'zod';

// Helper for dates/timestamps in request bodies
const dateSchema = z.union([
  z.string(), // ISO string
  z.number(), // timestamp
  z.date(),
  z.object({ seconds: z.number(), nanoseconds: z.number() }) // Firestore Timestamp-like
]).optional().nullable();

export const UserSchema = z.object({
  uid: z.string(),
  email: z.string().email(),
  display_name: z.string().min(1),
  role: z.enum(['admin', 'hr', 'manager', 'employee']),
  created_at: dateSchema,
  updated_at: dateSchema,
  last_login_at: dateSchema.optional(),
  is_active: z.boolean(),
});

export const EmployeeSchema = z.object({
  employee_id: z.string().min(1, 'Employee ID is required'),
  first_name: z.string().min(1, 'First name is required'),
  last_name: z.string().min(1, 'Last name is required'),
  preferred_name: z.string().optional().nullable(),
  email: z.string().email('Invalid email address'),
  work_phone: z.string().optional().nullable(),
  mobile_phone: z.string().optional().nullable(),
  job_title: z.string().min(1, 'Job title is required'),
  department_id: z.string().min(1, 'Department is required'),
  manager_id: z.string().optional().nullable(),
  employment_type: z.enum(['full_time', 'part_time', 'contractor', 'intern']),
  employment_status: z.enum(['active', 'on_leave', 'terminated']),
  location: z.string().optional().nullable(),
  office_site: z.string().optional().nullable(),
  hire_date: z.any(), // handled during save converts to firestore compatible
  termination_date: z.any().optional().nullable(),
  probation_end_date: z.any().optional().nullable(),
  base_salary: z.coerce.number().min(0, 'Base salary must be positive'),
  currency: z.string().min(1, 'Currency is required'),
  work_mode: z.enum(['onsite', 'remote', 'hybrid']),
  tags: z.array(z.string()).optional(),
  notes: z.string().optional().nullable(),
  created_by: z.string().optional().nullable(),
  updated_by: z.string().optional().nullable(),
  created_at: dateSchema,
  updated_at: dateSchema,
});

export const DepartmentSchema = z.object({
  name: z.string().min(1, 'Department name is required'),
  code: z.string().min(1, 'Department code is required'),
  description: z.string().optional().nullable(),
  head_id: z.string().optional().nullable(),
  is_active: z.boolean(),
  sort_order: z.coerce.number().optional().nullable(),
  created_at: dateSchema,
  updated_at: dateSchema,
});

export const JobRoleSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  default_department_id: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  seniority_level: z.string().optional().nullable(),
  is_active: z.boolean(),
  created_at: dateSchema,
  updated_at: dateSchema,
});

export const OrgSettingsSchema = z.object({
  org_id: z.string().min(1),
  company_name: z.string().min(1, 'Company name is required'),
  default_timezone: z.string().min(1, 'Default timezone is required'),
  default_currency: z.string().min(1, 'Default currency is required'),
  working_days: z.array(z.string()),
  hr_contact_email: z.string().email().optional().nullable(),
  demo_banner_dismissed: z.boolean(),
  created_at: dateSchema,
  updated_at: dateSchema,
});
