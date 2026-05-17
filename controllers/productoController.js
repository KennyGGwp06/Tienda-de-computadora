const db = require('../db');
const Producto = require('../models/Producto');

exports.listar = async (req, res) => {
  try {
    const [productos] = await Producto.getAll(req.query);
    res.json({ success: true, data: productos });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Error al obtener productos' });
  }
};

exports.detalle = async (req, res) => {
  try {
    const [productos] = await Producto.getById(req.params.id);
    if (productos.length === 0) {
      return res.status(404).json({ success: false, error: 'Producto no encontrado' });
    }
    res.json({ success: true, data: productos[0] });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Error al obtener producto' });
  }
};

exports.categorias = async (_req, res) => {
  try {
    const [categorias] = await db.query('SELECT * FROM categorias ORDER BY nombre');
    res.json({ success: true, data: categorias });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Error al obtener categorías' });
  }
};

exports.listarAdmin = async (_req, res) => {
  try {
    const [productos] = await Producto.getAllAdmin();
    res.json({ success: true, data: productos });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Error al obtener productos' });
  }
};

exports.crear = async (req, res) => {
  try {
    const { nombre, descripcion, precio, stock, categoria_id, imagen_url } = req.body;
    if (!nombre || precio == null) {
      return res.status(400).json({ success: false, error: 'Nombre y precio son obligatorios' });
    }
    const [resultado] = await Producto.create({
      nombre,
      descripcion: descripcion || '',
      precio,
      stock: stock ?? 0,
      categoria_id: categoria_id || null,
      imagen_url: imagen_url || '',
      activo: 1,
    });
    res.status(201).json({ success: true, data: { id: resultado.insertId }, message: 'Producto creado' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Error al crear producto' });
  }
};

exports.actualizar = async (req, res) => {
  try {
    const { nombre, descripcion, precio, stock, categoria_id, imagen_url, activo } = req.body;
    const datos = {};
    if (nombre !== undefined) datos.nombre = nombre;
    if (descripcion !== undefined) datos.descripcion = descripcion;
    if (precio !== undefined) datos.precio = precio;
    if (stock !== undefined) datos.stock = stock;
    if (categoria_id !== undefined) datos.categoria_id = categoria_id;
    if (imagen_url !== undefined) datos.imagen_url = imagen_url;
    if (activo !== undefined) datos.activo = activo;

    await Producto.update(req.params.id, datos);
    res.json({ success: true, message: 'Producto actualizado' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Error al actualizar producto' });
  }
};

exports.eliminar = async (req, res) => {
  try {
    await Producto.delete(req.params.id);
    res.json({ success: true, message: 'Producto desactivado' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Error al eliminar producto' });
  }
};

exports.metricas = async (_req, res) => {
  try {
    const [[{ total: totalProductos }]] = await db.query(
      'SELECT COUNT(*) AS total FROM productos WHERE activo = 1'
    );
    const [[{ total: totalPedidos }]] = await db.query('SELECT COUNT(*) AS total FROM pedidos');
    const [[{ ventas }]] = await db.query('SELECT COALESCE(SUM(total), 0) AS ventas FROM pedidos');
    res.json({
      success: true,
      data: { totalProductos, totalPedidos, ventas },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Error al obtener métricas' });
  }
};
