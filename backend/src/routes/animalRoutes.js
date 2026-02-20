const express = require('express');
const router = express.Router();

const {
  getAllAnimals,
  createAnimal,
  updateAnimal,
  deleteAnimal,
} = require('../controllers/animalController');

router.get('/', getAllAnimals);
router.post('/', createAnimal);
router.put('/:id', updateAnimal);
router.delete('/:id', deleteAnimal);

module.exports = router;
