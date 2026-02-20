const animalRepository = require('../repositories/animalsRepository');

//Mostrar Animais
const getAllAnimals = async (req, res) => {
  const animals = await animalRepository.getAllAnimals();
  res.json(animals);
};

//Criar Animais
const createAnimal = async (req, res) => {
  const { name, type, species, quantity, average_weight } = req.body;

  if (!name || !type || !species || !quantity) {
    return res.status(400).json({
      error: 'name, type, species e quantity são obrigatórios',
    });
  }

  if (type === 'individual' && quantity !== 1) {
    return res.status(400).json({
      error: 'Animal individual deve ter quantity = 1',
    });
  }

  if (type === 'batch' && quantity < 2) {
    return res.status(400).json({
      error: 'Lote deve ter quantity maior que 1',
    });
  }

  const newAnimal = await animalRepository.createAnimal({
    name,
    species,
    type,
    quantity,
    average_weight,
  });

  res.status(201).json(newAnimal);
};

//Editar Animais
const updateAnimal = async (req, res) => {
  const { id } = req.params;
  const { name, species, quantity, average_weight } = req.body;

  // validações de regra
  if (quantity !== undefined && quantity < 1) {
    return res.status(400).json({
      error: 'quantity deve ser maior que 0',
    });
  }

  const updatedAnimal = await animalRepository.updateAnimal(id, {
    name,
    species,
    quantity,
    average_weight,
  });

  if (!updatedAnimal) {
    return res.status(404).json({
      error: 'Animal não encontrado',
    });
  }

  res.json(updatedAnimal);
};

//Deletar animais
const deleteAnimal = async (req, res) => {
  const { id } = req.params;

  await animalRepository.deleteAnimal(id);

  res.status(204).send();
};

module.exports = {
  getAllAnimals,
  createAnimal,
  updateAnimal,
  deleteAnimal,
};
