const Carrito = require('../models/Carrito');
const Producto = require('../models/Producto');

exports.obtener = async (req, res) => {
  try {
    const [items] = await Carrito.getItems(req.usuario.id);
    const subtotal = items.reduce((sum, i) => sum + i.cantidad * parseFloat(i.precio_unitario), 0);
    res.json({ success: true, data: items, subtotal });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Error al obtener carrito' });
  }
};

exports.contar = async (req, res) => {
  try {
    const [[{ total }]] = await Carrito.getCount(req.usuario.id);
    res.json({ success: true, data: { total: Number(total) } });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Error al contar carrito' });
  }
};

exports.agregar = async (req, res) => {
  try {
    const { producto_id, cantidad = 1 } = req.body;
    if (!producto_id) {
      return res.status(400).json({ success: false, error: 'producto_id es obligatorio' });
    }

    const [productos] = await Producto.getById(producto_id);
    if (productos.length === 0 || !productos[0].activo) {
      return res.status(404).json({ success: false, error: 'Producto no encontrado' });
    }

    const producto = productos[0];
    if (producto.stock < cantidad) {
      return res.status(400).json({ success: false, error: 'Stock insuficiente' });
    }

    const [existentes] = await Carrito.buscarItem(req.usuario.id, producto_id);
    if (existentes.length > 0) {
      const nuevaCantidad = existentes[0].cantidad + cantidad;
      if (nuevaCantidad > producto.stock) {
        return res.status(400).json({ success: false, error: 'Stock insuficiente' });
      }
      await Carrito.actualizarCantidad(existentes[0].id, nuevaCantidad);
    } else {
      await Carrito.agregar({
        usuario_id: req.usuario.id,
        producto_id,
        cantidad,
        precio_unitario: producto.precio,
      });
    }

    res.json({ success: true, message: 'Producto agregado al carrito' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Error al agregar al carrito' });
  }
};

exports.actualizar = async (req, res) => {
  try {
    const { cantidad } = req.body;
    const id = req.params.id;
    if (!cantidad || cantidad < 1) {
      return res.status(400).json({ success: false, error: 'Cantidad inválida' });
    }

    const [items] = await Carrito.getItems(req.usuario.id);
    const item = items.find((i) => i.id === Number(id));
    if (!item) {
      return res.status(404).json({ success: false, error: 'Ítem no encontrado' });
    }
    if (cantidad > item.stock) {
      return res.status(400).json({ success: false, error: 'Stock insuficiente' });
    }

    await Carrito.actualizarCantidad(id, cantidad);
    res.json({ success: true, message: 'Cantidad actualizada' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Error al actualizar carrito' });
  }
};

exports.eliminar = async (req, res) => {
  try {
    await Carrito.eliminar(req.params.id, req.usuario.id);
    res.json({ success: true, message: 'Ítem eliminado del carrito' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Error al eliminar ítem' });
  }
};
