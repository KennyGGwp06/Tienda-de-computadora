const db = require('../db');

const Pedido = {
  crear: (data) => db.query('INSERT INTO pedidos SET ?', [data]),

  getByUsuario: (usuarioId) =>
    db.query('SELECT * FROM pedidos WHERE usuario_id = ? ORDER BY created_at DESC', [
      usuarioId,
    ]),

  getAll: () =>
    db.query(`
      SELECT pe.*, u.nombre AS cliente_nombre, u.email AS cliente_email
      FROM pedidos pe
      JOIN usuarios u ON pe.usuario_id = u.id
      ORDER BY pe.created_at DESC`),

  getUltimos: (limite = 5) =>
    db.query(
      `SELECT pe.*, u.nombre AS cliente_nombre
       FROM pedidos pe
       JOIN usuarios u ON pe.usuario_id = u.id
       ORDER BY pe.created_at DESC
       LIMIT ?`,
      [limite]
    ),

  getById: (id) => db.query('SELECT * FROM pedidos WHERE id = ?', [id]),

  actualizarEstado: (id, estado) =>
    db.query('UPDATE pedidos SET estado = ? WHERE id = ?', [estado, id]),

  contar: () => db.query('SELECT COUNT(*) AS total FROM pedidos'),

  totalVentas: () =>
    db.query("SELECT COALESCE(SUM(total), 0) AS ventas FROM pedidos WHERE estado != 'pendiente' OR estado = 'entregado'"),
};

module.exports = Pedido;
