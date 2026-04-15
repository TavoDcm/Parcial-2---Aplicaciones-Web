const express = require('express');
const router = express.Router();
const perfilController = require('../controllers/perfilController');

router.post('/', perfilController.crearPerfil);
router.put('/', perfilController.actualizarPerfil);
router.get('/:id_usuario', perfilController.obtenerPerfil);

module.exports = router;