// src/api.js
export const apiFetch = async (endpoint, options = {}) => {
  const baseURL = "http://localhost:8000/api";

  const response = await fetch(baseURL + endpoint, {
    headers: {
      "Content-Type": "application/json",
    },
    ...options,
  });

  if (!response.ok) {
    console.error("Error API:", await response.text());
    throw new Error("Error en la API");
  }

  return response.json();
};
