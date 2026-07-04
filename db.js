const { Pool } = require('pg');

const pool = new Pool({
  host: '127.0.0.1',
  port: 5432,
  database: 'usuarios_db',
  user: 'postgres',
  password: '',
});

pool.query('SELECT * FROM usuarios', (err, result) => {
  if (err) {
    console.error('Error conectando a la BD:', err.message);
  } else {
    console.log('Conexión a PostgreSQL exitosa');
  }
});

module.exports = pool;
