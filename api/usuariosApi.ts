
const BASE_URL = "https://jsonplaceholder.typicode.com";

export const obtenerUsuarios = async () => {
  try {
    const res = await fetch(`${BASE_URL}/users`);

    if (!res.ok) {
      throw new Error(`Error HTTP: ${res.status}`);
    }

    const data = await res.json();

    return data;
  } catch (error) {
    console.error("Error al obtener usuarios:", error);

    throw error;
  }
};


