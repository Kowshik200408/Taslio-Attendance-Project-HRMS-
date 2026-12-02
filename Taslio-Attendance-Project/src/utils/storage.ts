/**
 * Centralized LocalStorage SPA Persistence Engine
 * Enables fully persistent client-side state across browser refreshes (F5 / reload)
 */

export const STORAGE_KEYS = {
  EMPLOYEES: 'taslio_hrms_employees_v1',
  ATTENDANCE: 'taslio_hrms_attendance_v1',
  REGULARIZATION: 'taslio_hrms_regularization_v1',
  LEAVE_APPS: 'taslio_hrms_leave_apps_v1',
  AUDIT_LOGS: 'taslio_hrms_audit_logs_v1',
  HOLIDAYS: 'taslio_hrms_holidays_v1',
  ROSTER_MAP: 'taslio_hrms_roster_map_v1',
  PROJECTS: 'taslio_hrms_projects_v1',
  GEOFENCE: 'taslio_hrms_geofence_v1',
  CURRENT_ROLE: 'taslio_hrms_role_v1',
  IS_AUTHENTICATED: 'taslio_hrms_auth_v1',
  LOGGED_IN_USER_EMAIL: 'taslio_hrms_user_email_v1',
  LOGGED_IN_USER_ID: 'taslio_hrms_user_id_v1',
  USER_PASSWORDS: 'taslio_hrms_passwords_v1',
  ISSUED_LETTERS: 'taslio_hrms_issued_letters_v1'
} as const;

/**
 * Loads an item from localStorage with robust error handling and fallback
 */
export function loadFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed !== null && parsed !== undefined ? parsed : fallback;
  } catch (err) {
    console.warn(`[Taslio Storage] Failed to load key "${key}", falling back to defaults.`, err);
    return fallback;
  }
}

/**
 * Persists an item to localStorage with error handling
 */
export function saveToStorage<T>(key: string, data: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (err) {
    console.warn(`[Taslio Storage] Failed to save key "${key}".`, err);
  }
}

/**
 * Removes a specific key from localStorage
 */
export function removeFromStorage(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(key);
  } catch (err) {
    console.warn(`[Taslio Storage] Failed to remove key "${key}".`, err);
  }
}

/**
 * Clears all Taslio HRMS data and restores default factory seed state
 */
export function resetAppStorage(): void {
  if (typeof window === 'undefined') return;
  try {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
    window.location.reload();
  } catch (err) {
    console.error('[Taslio Storage] Error resetting demo data:', err);
  }
}

/**
 * Gets custom updated passwords from storage, merged with default credentials
 */
export function getStoredPasswords(): Record<string, string> {
  const defaults: Record<string, string> = {
    'superior@gmail.com': 'superior@123',
    'hr@gmail.com': 'hr@123',
    'finance@gmail.com': 'finance@123',
    'manager@gmail.com': 'manager@123',
    'mulagalapatipraveen012@gmail.com': 'praveen@123',
    'employee@gmail.com': 'employee@123',
    'ashok@taslio.com': 'superior@123',
    'admin@taslio.com': 'admin@123',
    'bhargavi@taslio.com': 'hr@123',
    'lokesh@taslio.com': 'finance@123',
    'madhu.saranya@taslio.com': 'manager@123',
    'rohan.gupta@taslio.com': 'employee@123',
    'rohan@gmail.com': 'employee@123',
    'vikram@taslio.com': 'employee@123'
  };
  const stored = loadFromStorage<Record<string, string>>(STORAGE_KEYS.USER_PASSWORDS, {});
  return { ...defaults, ...stored };
}

/**
 * Updates a corporate user password and saves to localStorage
 */
export function updateStoredPassword(email: string, newPass: string): void {
  const normalized = email.trim().toLowerCase();
  const current = getStoredPasswords();
  current[normalized] = newPass;
  saveToStorage(STORAGE_KEYS.USER_PASSWORDS, current);
}
