const pool = require('../config/db');

const crearPerfil = async ({ id_usuario, nombre, apellido, edad, correo, telefono }) => {
  const query = `
    INSERT INTO perfil (id_usuario, nombre, apellido, edad, correo, telefono)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *;
  `;

  const values = [id_usuario, nombre, apellido, edad, correo, telefono];
  const result = await pool.query(query, values);
  return result.rows[0];
};

const actualizarPerfil = async ({ id_usuario, nombre, apellido, edad, correo, telefono }) => {
  const query = `
    UPDATE perfil
    SET nombre = $2, apellido = $3, edad = $4, correo = $5, telefono = $6
    WHERE id_usuario = $1
    RETURNING *;
  `;

  const values = [id_usuario, nombre, apellido, edad, correo, telefono];
  const result = await pool.query(query, values);
  return result.rows[0];
};

const obtenerPerfil = async (id_usuario) => {
  const query = `
    SELECT * FROM perfil WHERE id_usuario = $1
  `;

  const result = await pool.query(query, [id_usuario]);
  return result.rows[0];
};

module.exports = {
  crearPerfil,
  actualizarPerfil,
  obtenerPerfil
};