const API_URL = 'http://localhost:3000';

//Mostrar
export const getAnimals = async () => {
  const response = await fetch(`${API_URL}/animals`);
  return response.json();
};

//Adicionar
export const createAnimal = async (animal) => {
  const response = await fetch(`${API_URL}/animals`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(animal),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error);
  }

  return response.json();
};

//Excluir
export const deleteAnimal = async (id) => {
  const response = await fetch(`${API_URL}/animals/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error);
  }

  return;
};

//Editar
export const updateAnimal = async (id, animal) => {
  const response = await fetch(`${API_URL}/animals/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(animal),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error);
  }

  return response.json();
};
