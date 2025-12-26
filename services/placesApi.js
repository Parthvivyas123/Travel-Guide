const API_BASE = "http://localhost:5000/api";

export async function fetchPlaces() {
  const res = await fetch(`${API_BASE}/places`);
  if (!res.ok) throw new Error("Failed to fetch places");
  return res.json();
}

export async function fetchPlaceBySlug(slug) {
  const res = await fetch(`${API_BASE}/places/slug/${slug}`);
  if (!res.ok) throw new Error("Failed to fetch place");
  return res.json();
}
