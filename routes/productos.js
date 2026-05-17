const express = require('express');
const router = express.Router();
const productoController = require('../controllers/productoController');
const verificarToken = require('../middleware/auth');
const { verificarAdmin } = require('../middleware/auth');

router.get('/', productoController.listar);
router.get('/categorias', productoController.categorias);
router.get('/admin/lista', verificarToken, verificarAdmin, productoController.listarAdmin);
router.get('/admin/metricas', verificarToken, verificarAdmin, productoController.metricas);
router.get('/:id', productoController.detalle);
router.post('/', verificarToken, verificarAdmin, productoController.crear);
router.put('/:id', verificarToken, verificarAdmin, productoController.actualizar);
router.delete('/:id', verificarToken, verificarAdmin, productoController.eliminar);

module.exports = router;
