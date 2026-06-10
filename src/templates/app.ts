import { hrmsEmployeeManagementTemplate } from './hrms_employee_management';

export type TemplateFieldType = 'string' | 'number' | 'boolean' | 'timestamp' | 'reference' | 'array';

export type TemplateField = {
  key: string;
  label: string;
  type: TemplateFieldType;
  required?: boolean;
  refTable?: string;
};

export type TemplateTable = {
  key: string;
  label: string;
  order: number;
  fields: TemplateField[];
};

/** HRM Template for Employee Management */
export const appTemplate = hrmsEmployeeManagementTemplate as unknown as {
  readonly key: string;
  readonly label: string;
  readonly tables: readonly TemplateTable[];
};
