const express = require('express');
const router = express.Router();
const pedidoController = require('../controllers/pedidoController');
const verificarToken = require('../middleware/auth');
const { verificarAdmin } = require('../middleware/auth');

router.post('/', verificarToken, pedidoController.crear);
router.get('/mis-pedidos', verificarToken, pedidoController.misPedidos);
router.get('/ultimos', verificarToken, verificarAdmin, pedidoController.ultimos);
router.get('/', verificarToken, verificarAdmin, pedidoController.listar);
router.patch('/:id/estado', verificarToken, verificarAdmin, pedidoController.actualizarEstado);

module.exports = router;
