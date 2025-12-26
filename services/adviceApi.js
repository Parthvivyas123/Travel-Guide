// src/services/adviceApi.js
const API_BASE = "http://localhost:5000/api";

export async function fetchAdviceBySlug(slug) {
  const res = await fetch(`${API_BASE}/advice/${slug}`);
  if (!res.ok) {
    throw new Error("Failed to fetch advice");
  }
  return res.json();
}

export async function fetchAllAdvice() {
  const res = await fetch(`${API_BASE}/advice`);
  if (!res.ok) {
    throw new Error("Failed to fetch advice list");
  }
  return res.json();
}
