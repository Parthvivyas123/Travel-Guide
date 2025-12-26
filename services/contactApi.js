const API_BASE = process.env.REACT_APP_API_BASE_URL;

export async function sendContact(formData) {
  const res = await fetch(`${API_BASE}/contact`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || "Failed to submit contact form");
  }

  return res.json();
}
