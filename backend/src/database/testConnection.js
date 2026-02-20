const pool = require('./db');

async function testConnection() {
  try {
    const result = await pool.query('SELECT NOW()');
    console.log('Conectado ao PostgreSQL:', result.rows[0]);
  } catch (error) {
    console.error('Erro ao conectar no banco:', error);
  }
}

testConnection();
