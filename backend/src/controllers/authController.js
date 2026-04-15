const authService = require('../services/authService');

const login = async (req, res) => {
  try {
    const { usuarioCorreo, password } = req.body;

    if (!usuarioCorreo || !password) {
      return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
    }

    const usuario = await authService.login(usuarioCorreo, password);

    if (!usuario) {
      return res.status(401).json({ mensaje: 'Credenciales incorrectas' });
    }

    res.status(200).json({
      mensaje: 'Login correcto',
      usuario
    });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error en el servidor' });
  }
};

module.exports = { login };