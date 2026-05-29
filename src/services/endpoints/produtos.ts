import api from "../api";

export async function load() {
  const response = await api.get("/products");

  return response.data;
}
