const pool = require('../config/db');

const login = async (usuarioCorreo, password) => {
  const query = `
    SELECT * FROM usuarios
    WHERE (usuario = $1 OR correo = $1) AND password = $2
  `;

  const values = [usuarioCorreo, password];
  const result = await pool.query(query, values);

  if (result.rows.length === 0) {
    return null;
  }

  return result.rows[0];
};

module.exports = { login };