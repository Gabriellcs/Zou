import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getAnimals, updateAnimal } from '../services/api';

function AnimalsEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [type, setType] = useState('individual');
  const [species, setSpecies] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [weight, setWeight] = useState('');

  useEffect(() => {
    loadAnimal();
  }, []);

  const loadAnimal = async () => {
    const animals = await getAnimals();
    const animal = animals.find((a) => a.id === Number(id));

    if (!animal) {
      alert('Animal não encontrado');
      navigate('/animals');
      return;
    }

    setName(animal.name);
    setType(animal.type);
    setSpecies(animal.species);
    setQuantity(animal.quantity);
    setWeight(animal.weight || '');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await updateAnimal(id, {
      name,
      type,
      species,
      quantity: Number(quantity),
      weight: weight ? Number(weight) : null,
    });

    alert('Animal atualizado com sucesso!');
    navigate('/animals');
  };

  return (
    <div>
      <h1>Editar Animal</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Espécie"
          value={species}
          onChange={(e) => setSpecies(e.target.value)}
        />

        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="individual">Individual</option>
          <option value="batch">Lote</option>
        </select>

        <input
          type="number"
          placeholder="Quantidade"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <input
          type="number"
          placeholder="Peso (opcional)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />

        <button type="submit">Salvar alterações</button>
      </form>
    </div>
  );
}

export default AnimalsEditPage;
