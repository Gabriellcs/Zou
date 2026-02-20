const pool = require('../database/db');

const getAllAnimals = async () => {
  const { rows } = await pool.query('SELECT * FROM animals ORDER BY id DESC');
  return rows;
};

const createAnimal = async (animal) => {
  const { name, species, type, quantity, average_weight } = animal;

  const { rows } = await pool.query(
    `
    INSERT INTO animals
      (name, species, type, quantity, average_weight)
    VALUES
      ($1, $2, $3, $4, $5)
    RETURNING *
    `,
    [name, species, type, quantity, average_weight],
  );

  return rows[0];
};

const updateAnimal = async (id, animal) => {
  const { name, species, quantity, average_weight } = animal;

  const { rows } = await pool.query(
    `
    UPDATE animals
    SET
      name = COALESCE($1, name),
      species = COALESCE($2, species),
      quantity = COALESCE($3, quantity),
      average_weight = COALESCE($4, average_weight)
    WHERE id = $5
    RETURNING *
    `,
    [name, species, quantity, average_weight, id],
  );

  return rows[0];
};

const deleteAnimal = async (id) => {
  await pool.query('DELETE FROM animals WHERE id = $1', [id]);
};

module.exports = {
  getAllAnimals,
  createAnimal,
  updateAnimal,
  deleteAnimal,
};
