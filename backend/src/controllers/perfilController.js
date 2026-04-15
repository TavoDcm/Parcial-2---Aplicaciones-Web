const perfilService = require('../services/perfilService');

const validarDatos = (datos) => {
  const { nombre, apellido, edad, correo, telefono } = datos;

  if (!nombre || !apellido || !edad || !correo || !telefono) {
    return 'Todos los campos son obligatorios';
  }

  if (isNaN(edad)) {
    return 'La edad debe ser numérica';
  }

  const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!correoValido.test(correo)) {
    return 'El correo no tiene un formato válido';
  }

  const telefonoValido = /^\d{8}$/;
  if (!telefonoValido.test(telefono)) {
    return 'El teléfono debe tener 8 dígitos';
  }

  return null;
};

const crearPerfil = async (req, res) => {
  try {
    const errorValidacion = validarDatos(req.body);
    if (errorValidacion) {
      return res.status(400).json({ mensaje: errorValidacion });
    }

    const perfil = await perfilService.crearPerfil(req.body);
    res.status(201).json({ mensaje: 'Perfil creado correctamente', perfil });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear perfil' });
  }
};

const actualizarPerfil = async (req, res) => {
  try {
    const errorValidacion = validarDatos(req.body);
    if (errorValidacion) {
      return res.status(400).json({ mensaje: errorValidacion });
    }

    const perfil = await perfilService.actualizarPerfil(req.body);
    res.status(200).json({ mensaje: 'Perfil actualizado correctamente', perfil });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar perfil' });
  }
};

const obtenerPerfil = async (req, res) => {
  try {
    const { id_usuario } = req.params;
    const perfil = await perfilService.obtenerPerfil(id_usuario);

    if (!perfil) {
      return res.status(404).json({ mensaje: 'Perfil no encontrado' });
    }

    res.status(200).json(perfil);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener perfil' });
  }
};

module.exports = { crearPerfil, actualizarPerfil, obtenerPerfil };