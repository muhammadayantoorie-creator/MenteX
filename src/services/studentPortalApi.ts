/**
 * Student Portal Backend API Bridge
 * Connects Frontend Student Portal UI to Express / Node backend API endpoints
 */

const API_BASE = '/api/v1/student-portal';

export async function fetchStudentProfile(identifier: string) {
  try {
    const res = await fetch(`${API_BASE}/profile/${encodeURIComponent(identifier)}`);
    if (!res.ok) throw new Error(`Server returned ${res.status}`);
    const json = await res.json();
    return json.data;
  } catch (err) {
    console.warn('Backend API offline or student not found, using frontend fallback:', err);
    return null;
  }
}

export async function fetchStudentSchedule(identifier: string) {
  try {
    const res = await fetch(`${API_BASE}/schedule/${encodeURIComponent(identifier)}`);
    if (!res.ok) throw new Error(`Server returned ${res.status}`);
    const json = await res.json();
    return json.data;
  } catch (err) {
    console.warn('Backend API offline, using frontend schedule fallback:', err);
    return null;
  }
}

export async function fetchAdmitCardData(identifier: string) {
  try {
    const res = await fetch(`${API_BASE}/admit-card/${encodeURIComponent(identifier)}`);
    if (!res.ok) throw new Error(`Server returned ${res.status}`);
    const json = await res.json();
    return json.data;
  } catch (err) {
    console.warn('Backend API offline, using local admit card generator:', err);
    return null;
  }
}

export async function submitStudentAppeal(appeal: {
  studentIdentifier: string;
  type: string;
  subject: string;
  description: string;
}) {
  try {
    const res = await fetch(`${API_BASE}/appeals`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(appeal),
    });
    if (!res.ok) throw new Error(`Server returned ${res.status}`);
    const json = await res.json();
    return json;
  } catch (err) {
    console.error('Failed to submit appeal to backend:', err);
    return { success: false, message: 'Backend unreachable.' };
  }
}

export async function fetchAnnouncements(department?: string) {
  try {
    const query = department ? `?department=${encodeURIComponent(department)}` : '';
    const res = await fetch(`${API_BASE}/announcements${query}`);
    if (!res.ok) throw new Error(`Server returned ${res.status}`);
    const json = await res.json();
    return json.data;
  } catch (err) {
    console.warn('Backend API offline, using fallback announcements:', err);
    return null;
  }
}

export async function verifyGateQrCode(qrText: string, scannedBy: string = 'Gate Control') {
  try {
    const res = await fetch(`${API_BASE}/verify-gate-qr`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ qrText, scannedBy }),
    });
    const json = await res.json();
    return json;
  } catch (err) {
    console.error('QR Gate Verification call failed:', err);
    return { success: false, message: 'Server unreachable' };
  }
}

export function getDownloadAdmitCardPdfUrl(identifier: string): string {
  return `${API_BASE}/admit-card/${encodeURIComponent(identifier)}/pdf`;
}
