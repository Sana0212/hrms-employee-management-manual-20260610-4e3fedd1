import { TemplateFieldType } from './app';

export interface HRMSTemplateField {
  key: string;
  label: string;
  type: TemplateFieldType | 'array';
  required?: boolean;
  refTable?: string;
}

export interface HRMSTemplateTable {
  key: string;
  label: string;
  order: number;
  fields: HRMSTemplateField[];
}

export const hrmsEmployeeManagementTemplate = {
  key: 'hrms_employee_management',
  label: 'HRMS / Employee Management',
  tables: [
    {
      key: 'users',
      label: 'Users',
      order: 10,
      fields: [
        { key: 'uid', label: 'User ID', type: 'string', required: true },
        { key: 'email', label: 'Email', type: 'string', required: true },
        { key: 'display_name', label: 'Display Name', type: 'string', required: true },
        { key: 'role', label: 'Role', type: 'string', required: true },
        { key: 'created_at', label: 'Created At', type: 'timestamp', required: true },
        { key: 'updated_at', label: 'Updated At', type: 'timestamp', required: true },
        { key: 'last_login_at', label: 'Last Login At', type: 'timestamp' },
        { key: 'is_active', label: 'Is Active', type: 'boolean', required: true },
      ],
    },
    {
      key: 'employees',
      label: 'Employees',
      order: 20,
      fields: [
        { key: 'employee_id', label: 'Employee ID', type: 'string', required: true },
        { key: 'first_name', label: 'First Name', type: 'string', required: true },
        { key: 'last_name', label: 'Last Name', type: 'string', required: true },
        { key: 'preferred_name', label: 'Preferred Name', type: 'string' },
        { key: 'email', label: 'Email', type: 'string', required: true },
        { key: 'work_phone', label: 'Work Phone', type: 'string' },
        { key: 'mobile_phone', label: 'Mobile Phone', type: 'string' },
        { key: 'job_title', label: 'Job Title', type: 'string', required: true },
        { key: 'department_id', label: 'Department', type: 'reference', refTable: 'departments', required: true },
        { key: 'manager_id', label: 'Manager ID', type: 'string' },
        { key: 'employment_type', label: 'Employment Type', type: 'string', required: true },
        { key: 'employment_status', label: 'Employment Status', type: 'string', required: true },
        { key: 'location', label: 'Location', type: 'string' },
        { key: 'office_site', label: 'Office Site', type: 'string' },
        { key: 'hire_date', label: 'Hire Date', type: 'timestamp', required: true },
        { key: 'termination_date', label: 'Termination Date', type: 'timestamp' },
        { key: 'probation_end_date', label: 'Probation End Date', type: 'timestamp' },
        { key: 'base_salary', label: 'Base Salary', type: 'number', required: true },
        { key: 'currency', label: 'Currency', type: 'string', required: true },
        { key: 'work_mode', label: 'Work Mode', type: 'string', required: true },
        { key: 'tags', label: 'Tags', type: 'array' },
        { key: 'notes', label: 'Notes', type: 'string' },
        { key: 'created_by', label: 'Created By', type: 'string' },
        { key: 'updated_by', label: 'Updated By', type: 'string' },
        { key: 'created_at', label: 'Created At', type: 'timestamp', required: true },
        { key: 'updated_at', label: 'Updated At', type: 'timestamp', required: true },
      ],
    },
    {
      key: 'departments',
      label: 'Departments',
      order: 30,
      fields: [
        { key: 'name', label: 'Department Name', type: 'string', required: true },
        { key: 'code', label: 'Code', type: 'string', required: true },
        { key: 'description', label: 'Description', type: 'string' },
        { key: 'head_id', label: 'Department Head', type: 'string' },
        { key: 'is_active', label: 'Is Active', type: 'boolean', required: true },
        { key: 'sort_order', label: 'Sort Order', type: 'number' },
        { key: 'created_at', label: 'Created At', type: 'timestamp', required: true },
        { key: 'updated_at', label: 'Updated At', type: 'timestamp', required: true },
      ],
    },
    {
      key: 'job_roles',
      label: 'Job Roles',
      order: 40,
      fields: [
        { key: 'title', label: 'Title', type: 'string', required: true },
        { key: 'default_department_id', label: 'Default Department', type: 'reference', refTable: 'departments' },
        { key: 'description', label: 'Description', type: 'string' },
        { key: 'seniority_level', label: 'Seniority Level', type: 'string' },
        { key: 'is_active', label: 'Is Active', type: 'boolean', required: true },
        { key: 'created_at', label: 'Created At', type: 'timestamp', required: true },
        { key: 'updated_at', label: 'Updated At', type: 'timestamp', required: true },
      ],
    },
    {
      key: 'org_settings',
      label: 'Organization Settings',
      order: 50,
      fields: [
        { key: 'org_id', label: 'Org ID', type: 'string', required: true },
        { key: 'company_name', label: 'Company Name', type: 'string', required: true },
        { key: 'default_timezone', label: 'Default Timezone', type: 'string', required: true },
        { key: 'default_currency', label: 'Default Currency', type: 'string', required: true },
        { key: 'working_days', label: 'Working Days', type: 'array', required: true },
        { key: 'hr_contact_email', label: 'HR Contact Email', type: 'string' },
        { key: 'demo_banner_dismissed', label: 'Demo Banner Dismissed', type: 'boolean', required: true },
        { key: 'created_at', label: 'Created At', type: 'timestamp', required: true },
        { key: 'updated_at', label: 'Updated At', type: 'timestamp', required: true },
      ],
    },
  ],
} as const;
