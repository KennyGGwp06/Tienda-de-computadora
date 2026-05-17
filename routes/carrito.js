const express = require('express');
const router = express.Router();
const carritoController = require('../controllers/carritoController');
const verificarToken = require('../middleware/auth');

router.use(verificarToken);

router.get('/', carritoController.obtener);
router.get('/count', carritoController.contar);
router.post('/', carritoController.agregar);
router.put('/:id', carritoController.actualizar);
router.delete('/:id', carritoController.eliminar);

module.exports = router;
