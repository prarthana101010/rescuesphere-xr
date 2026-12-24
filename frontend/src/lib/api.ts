import { exportDemoCsv, handleDemoRequest, setLocalDemoActive } from './demoStore';

const isLocalHost =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

const configuredApi = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
const API_BASE = configuredApi || (isLocalHost ? 'http://localhost:8000' : '');

export const TOKEN_KEY = 'rescuesphere_jwt';

export function getStoredToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  if (!API_BASE) {
    setLocalDemoActive(true);
    return handleDemoRequest<T>(path, options);
  }

  const token = getStoredToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };
  if (token && !token.startsWith('local-demo-')) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
    });

    if (response.status === 204) {
      setLocalDemoActive(false);
      return undefined as unknown as T;
    }

    if (!response.ok) {
      let detail = `Request failed (${response.status})`;
      try {
        const data = await response.json();
        if (typeof data?.detail === 'string') detail = data.detail;
        else if (Array.isArray(data?.detail)) detail = data.detail.map((d: { msg?: string }) => d.msg || '').join(', ');
      } catch {
        // ignore json parse failure
      }
      throw new ApiError(response.status, detail);
    }

    setLocalDemoActive(false);
    return (await response.json()) as T;
  } catch (err) {
    // Only fall back to clearly-labeled local browser demo when FastAPI backend is unreachable
    if (err instanceof TypeError) {
      setLocalDemoActive(true);
      return handleDemoRequest<T>(path, options);
    }
    throw err;
  }
}

export async function downloadReport(kind: 'csv' | 'pdf'): Promise<void> {
  if (!API_BASE) {
    if (kind === 'csv') exportDemoCsv();
    else window.print();
    return;
  }

  const token = getStoredToken();
  const headers: Record<string, string> = {};
  if (token && !token.startsWith('local-demo-')) headers.Authorization = `Bearer ${token}`;
  try {
    const response = await fetch(`${API_BASE}/api/analytics/export/${kind}`, { headers });
    if (!response.ok) throw new Error(`Failed to export ${kind.toUpperCase()} report.`);
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rescuesphere-xr-report.${kind}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  } catch {
    if (kind === 'csv') {
      exportDemoCsv();
    } else {
      window.print();
    }
  }
}
