const Carrito = require('../models/Carrito');
const Pedido = require('../models/Pedido');
const Producto = require('../models/Producto');

exports.crear = async (req, res) => {
  try {
    const { direccion } = req.body;
    if (!direccion || direccion.trim().length < 5) {
      return res.status(400).json({ success: false, error: 'Ingresa una dirección válida' });
    }

    const [items] = await Carrito.getItems(req.usuario.id);
    if (items.length === 0) {
      return res.status(400).json({ success: false, error: 'El carrito está vacío' });
    }

    for (const item of items) {
      if (item.cantidad > item.stock) {
        return res.status(400).json({
          success: false,
          error: `Stock insuficiente para "${item.nombre}"`,
        });
      }
    }

    const total = items.reduce(
      (sum, i) => sum + i.cantidad * parseFloat(i.precio_unitario),
      0
    );

    const [resultado] = await Pedido.crear({
      usuario_id: req.usuario.id,
      total,
      estado: 'pendiente',
      direccion: direccion.trim(),
    });

    for (const item of items) {
      const [stockResult] = await Producto.actualizarStock(item.producto_id, item.cantidad);
      if (stockResult.affectedRows === 0) {
        return res.status(400).json({ success: false, error: 'Error de stock al procesar pedido' });
      }
    }

    await Carrito.vaciar(req.usuario.id);

    res.status(201).json({
      success: true,
      data: { id: resultado.insertId, total },
      message: 'Pedido confirmado',
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Error al crear pedido' });
  }
};

exports.misPedidos = async (req, res) => {
  try {
    const [pedidos] = await Pedido.getByUsuario(req.usuario.id);
    res.json({ success: true, data: pedidos });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Error al obtener pedidos' });
  }
};

exports.listar = async (_req, res) => {
  try {
    const [pedidos] = await Pedido.getAll();
    res.json({ success: true, data: pedidos });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Error al obtener pedidos' });
  }
};

exports.ultimos = async (_req, res) => {
  try {
    const [pedidos] = await Pedido.getUltimos(5);
    res.json({ success: true, data: pedidos });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Error al obtener pedidos' });
  }
};

exports.actualizarEstado = async (req, res) => {
  try {
    const { estado } = req.body;
    const estadosValidos = ['pendiente', 'procesando', 'enviado', 'entregado'];
    if (!estadosValidos.includes(estado)) {
      return res.status(400).json({ success: false, error: 'Estado inválido' });
    }
    await Pedido.actualizarEstado(req.params.id, estado);
    res.json({ success: true, message: 'Estado actualizado' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Error al actualizar pedido' });
  }
};
