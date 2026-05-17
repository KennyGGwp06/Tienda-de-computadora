const db = require('../db');

const Carrito = {
  getItems: (usuarioId) =>
    db.query(
      `SELECT ci.*, p.nombre, p.imagen_url, p.stock
       FROM carrito_items ci
       JOIN productos p ON ci.producto_id = p.id
       WHERE ci.usuario_id = ?`,
      [usuarioId]
    ),

  getCount: (usuarioId) =>
    db.query(
      'SELECT COALESCE(SUM(cantidad), 0) AS total FROM carrito_items WHERE usuario_id = ?',
      [usuarioId]
    ),

  buscarItem: (usuarioId, productoId) =>
    db.query('SELECT * FROM carrito_items WHERE usuario_id = ? AND producto_id = ?', [
      usuarioId,
      productoId,
    ]),

  agregar: (data) => db.query('INSERT INTO carrito_items SET ?', [data]),

  actualizarCantidad: (id, cantidad) =>
    db.query('UPDATE carrito_items SET cantidad = ? WHERE id = ?', [cantidad, id]),

  eliminar: (id, usuarioId) =>
    db.query('DELETE FROM carrito_items WHERE id = ? AND usuario_id = ?', [id, usuarioId]),

  vaciar: (usuarioId) =>
    db.query('DELETE FROM carrito_items WHERE usuario_id = ?', [usuarioId]),
};

module.exports = Carrito;
