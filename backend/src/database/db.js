const pg = require('pg');

const pool = new pg.Pool({
  host: 'localhost',
  port: 5432,
  user: 'postgres',
  password: '2039',
  database: 'zou_db',
});

module.exports = pool;
