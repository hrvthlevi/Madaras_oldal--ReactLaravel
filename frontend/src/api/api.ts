const API_URL = "http://127.0.0.1:8000/api";

export async function fetchBirds() {
  const response = await fetch(`${API_URL}/birds`);

  if (!response.ok) {
    throw new Error("Nem sikerült lekérni a madarakat.");
  }

  return response.json();
}

export async function fetchHabitats() {
  const response = await fetch(`${API_URL}/habitats`);
  if (!response.ok) {
    throw new Error("Nem sikerült lekérni a madarakat.");
  }

  return response.json();
}
