const API_URL = process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, '');

export type NearbyStore = {
  id: string;
  name: string;
  address: string;
  phone: string;
  latitude: number;
  longitude: number;
  distance_km: number;
};

export async function findNearbyStores(latitude: number, longitude: number, radiusKm = 3.5): Promise<NearbyStore[]> {
  if (!API_URL) throw new Error('The API is not configured yet. Set EXPO_PUBLIC_API_URL when the backend is deployed.');
  const params = new URLSearchParams({
    lat: String(latitude),
    lng: String(longitude),
    radiusKm: String(radiusKm),
  });
  const response = await fetch(`${API_URL}/api/stores?${params.toString()}`);
  if (!response.ok) throw new Error('Could not load nearby stores. Please try again.');
  const data = await response.json() as { stores: NearbyStore[] };
  return data.stores;
}
