import { FieldValue } from 'firebase-admin/firestore';
import { getAdminFirestore } from '@/lib/firebase/admin';
import { appCollection, ensureAppTables } from '@/lib/firebase/collections';
import { DbUser, DbEmployee, DbDepartment, DbJobRole, DbOrgSettings } from './app-data';

// Helper to sanitize date or convert to Date object / Timestamp
function toDateOrNull(val: any): Date | null {
  if (!val) return null;
  return new Date(val);
}

// Ensure non-undefined properties for firestore writes
function sanitizeData(obj: any): any {
  const result: any = {};
  for (const key of Object.keys(obj)) {
    if (obj[key] === undefined) {
      continue;
    }
    if (obj[key] instanceof Date) {
      result[key] = obj[key];
    } else if (obj[key] !== null && typeof obj[key] === 'object' && !Array.isArray(obj[key])) {
      result[key] = sanitizeData(obj[key]);
    } else {
      result[key] = obj[key];
    }
  }
  return result;
}

// --- USERS WRITE HELPERS ---
export async function createUser(
  input: Omit<DbUser, 'id' | 'created_at' | 'updated_at'>,
): Promise<DbUser> {
  const db = getAdminFirestore();
  await ensureAppTables(db);
  const ref = appCollection(db, 'users').doc(input.uid);
  const now = new Date();

  const data = sanitizeData({
    ...input,
    created_at: now,
    updated_at: now,
  });

  await ref.set(data);
  return { id: ref.id, ...data };
}

export async function updateUser(
  id: string,
  input: Partial<Omit<DbUser, 'id' | 'uid' | 'created_at' | 'updated_at'>>,
): Promise<void> {
  const db = getAdminFirestore();
  const ref = appCollection(db, 'users').doc(id);

  const data = sanitizeData({
    ...input,
    updated_at: new Date(),
  });

  await ref.update(data);
}

// --- EMPLOYEES WRITE HELPERS ---
export async function createEmployee(
  input: Omit<DbEmployee, 'id' | 'created_at' | 'updated_at' | 'hire_date' | 'termination_date' | 'probation_end_date'> & {
    hire_date: Date | string;
    termination_date?: Date | string | null;
    probation_end_date?: Date | string | null;
  },
  actorId?: string,
): Promise<DbEmployee> {
  const db = getAdminFirestore();
  await ensureAppTables(db);
  const ref = appCollection(db, 'employees').doc();
  const now = new Date();

  const data = sanitizeData({
    ...input,
    hire_date: toDateOrNull(input.hire_date) || now,
    termination_date: toDateOrNull(input.termination_date),
    probation_end_date: toDateOrNull(input.probation_end_date),
    created_by: actorId || null,
    updated_by: actorId || null,
    created_at: now,
    updated_at: now,
  });

  await ref.set(data);
  return { id: ref.id, ...data };
}

export async function updateEmployee(
  id: string,
  input: Partial<Omit<DbEmployee, 'id' | 'created_at' | 'updated_at' | 'hire_date' | 'termination_date' | 'probation_end_date'>> & {
    hire_date?: Date | string;
    termination_date?: Date | string | null;
    probation_end_date?: Date | string | null;
  },
  actorId?: string,
): Promise<void> {
  const db = getAdminFirestore();
  const ref = appCollection(db, 'employees').doc(id);

  const data: any = {
    ...input,
    updated_by: actorId || null,
    updated_at: new Date(),
  };

  if (input.hire_date !== undefined) {
    data.hire_date = toDateOrNull(input.hire_date);
  }
  if (input.termination_date !== undefined) {
    data.termination_date = toDateOrNull(input.termination_date);
  }
  if (input.probation_end_date !== undefined) {
    data.probation_end_date = toDateOrNull(input.probation_end_date);
  }

  await ref.update(sanitizeData(data));
}

export async function softDeleteEmployee(id: string, actorId?: string): Promise<void> {
  const db = getAdminFirestore();
  const ref = appCollection(db, 'employees').doc(id);
  const now = new Date();

  await ref.update(
    sanitizeData({
      employment_status: 'terminated',
      termination_date: now,
      updated_by: actorId || null,
      updated_at: now,
    }),
  );
}

// --- DEPARTMENTS WRITE HELPERS ---
export async function createDepartment(
  input: Omit<DbDepartment, 'id' | 'created_at' | 'updated_at'>,
): Promise<DbDepartment> {
  const db = getAdminFirestore();
  await ensureAppTables(db);
  const ref = appCollection(db, 'departments').doc();
  const now = new Date();

  const data = sanitizeData({
    ...input,
    created_at: now,
    updated_at: now,
  });

  await ref.set(data);
  return { id: ref.id, ...data };
}

export async function updateDepartment(
  id: string,
  input: Partial<Omit<DbDepartment, 'id' | 'created_at' | 'updated_at'>>,
): Promise<void> {
  const db = getAdminFirestore();
  const ref = appCollection(db, 'departments').doc(id);

  const data = sanitizeData({
    ...input,
    updated_at: new Date(),
  });

  await ref.update(data);
}

export async function softArchiveDepartment(id: string): Promise<void> {
  const db = getAdminFirestore();
  const ref = appCollection(db, 'departments').doc(id);

  await ref.update(
    sanitizeData({
      is_active: false,
      updated_at: new Date(),
    }),
  );
}

// --- JOB ROLES WRITE HELPERS ---
export async function createJobRole(
  input: Omit<DbJobRole, 'id' | 'created_at' | 'updated_at'>,
): Promise<DbJobRole> {
  const db = getAdminFirestore();
  await ensureAppTables(db);
  const ref = appCollection(db, 'job_roles').doc();
  const now = new Date();

  const data = sanitizeData({
    ...input,
    created_at: now,
    updated_at: now,
  });

  await ref.set(data);
  return { id: ref.id, ...data };
}

export async function updateJobRole(
  id: string,
  input: Partial<Omit<DbJobRole, 'id' | 'created_at' | 'updated_at'>>,
): Promise<void> {
  const db = getAdminFirestore();
  const ref = appCollection(db, 'job_roles').doc(id);

  const data = sanitizeData({
    ...input,
    updated_at: new Date(),
  });

  await ref.update(data);
}

export async function softArchiveJobRole(id: string): Promise<void> {
  const db = getAdminFirestore();
  const ref = appCollection(db, 'job_roles').doc(id);

  await ref.update(
    sanitizeData({
      is_active: false,
      updated_at: new Date(),
    }),
  );
}

// --- ORG SETTINGS WRITE HELPERS ---
export async function updateOrCreateOrgSettings(
  input: Partial<Omit<DbOrgSettings, 'id' | 'created_at' | 'updated_at'>> & {
    org_id: string;
    company_name: string;
  },
): Promise<void> {
  const db = getAdminFirestore();
  await ensureAppTables(db);
  const cols = appCollection(db, 'org_settings');
  const snapshot = await cols.limit(1).get();

  const now = new Date();

  if (snapshot.empty) {
    const ref = cols.doc();
    const data = sanitizeData({
      org_id: input.org_id,
      company_name: input.company_name,
      default_timezone: input.default_timezone || 'UTC',
      default_currency: input.default_currency || 'USD',
      working_days: input.working_days || ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      hr_contact_email: input.hr_contact_email || '',
      demo_banner_dismissed: input.demo_banner_dismissed || false,
      created_at: now,
      updated_at: now,
    });
    await ref.set(data);
  } else {
    const ref = snapshot.docs[0].ref;
    const data = sanitizeData({
      ...input,
      updated_at: now,
    });
    await ref.update(data);
  }
}
