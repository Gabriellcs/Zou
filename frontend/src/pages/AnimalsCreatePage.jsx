import { useState } from 'react';
import { createAnimal } from '../services/api';
import { useNavigate } from 'react-router-dom';

function AnimalsCreatePage() {
  const [name, setName] = useState('');
  const [type, setType] = useState('individual');
  const [species, setSpecies] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [weight, setWeight] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    await createAnimal({
      name,
      type,
      species,
      quantity: Number(quantity),
      average_weight: weight ? Number(weight) : null,
    });

    alert('Animal cadastrado com sucesso!');
    navigate('/animals'); // volta para a pagina de listagem
  };

  return (
    <div>
      <h1>Cadastrar Animal</h1>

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

        <button type="submit">Salvar</button>
      </form>
    </div>
  );
}

export default AnimalsCreatePage;
