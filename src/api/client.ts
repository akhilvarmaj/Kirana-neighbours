import * as SecureStore from 'expo-secure-store';

const API_URL = process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, '');
const SESSION_KEY = 'kn_customer_session_v1';

export type CustomerProfile = {
  id: string;
  full_name: string;
  phone_e164: string;
  preferred_language: string;
  phone_verified: false;
  created_at: string;
};

export type NearbyStore = {
  id: string; name: string; address: string; phone: string;
  latitude: number; longitude: number; distance_km: number;
};

async function request<T>(path: string, options: RequestInit = {}, token?: string): Promise<T> {
  if (!API_URL) throw new Error('The service is not connected yet. The backend must be deployed before registration can be used.');
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({})) as { error?: string };
    throw new Error(body.error || 'Something went wrong. Please try again.');
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export async function registerCustomer(fullName: string, phone: string): Promise<CustomerProfile> {
  const data = await request<{ customer: CustomerProfile; sessionToken: string }>('/api/customer/register', {
    method: 'POST', body: JSON.stringify({ fullName, phone }),
  });
  await SecureStore.setItemAsync(SESSION_KEY, data.sessionToken);
  return data.customer;
}

export async function getSavedCustomer(): Promise<CustomerProfile | null> {
  const token = await SecureStore.getItemAsync(SESSION_KEY);
  if (!token) return null;
  try {
    const data = await request<{ customer: CustomerProfile }>('/api/customer/me', {}, token);
    return data.customer;
  } catch {
    await SecureStore.deleteItemAsync(SESSION_KEY);
    return null;
  }
}

export async function logoutCustomer(): Promise<void> {
  const token = await SecureStore.getItemAsync(SESSION_KEY);
  if (token) {
    try { await request<void>('/api/customer/logout', { method: 'POST' }, token); }
    finally { await SecureStore.deleteItemAsync(SESSION_KEY); }
  }
}

export async function findNearbyStores(latitude: number, longitude: number, radiusKm = 3.5): Promise<NearbyStore[]> {
  const params = new URLSearchParams({ lat: String(latitude), lng: String(longitude), radiusKm: String(radiusKm) });
  const data = await request<{ stores: NearbyStore[] }>(`/api/stores?${params.toString()}`);
  return data.stores;
}
