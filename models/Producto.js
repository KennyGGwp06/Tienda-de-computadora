const db = require('../db');

const Producto = {
  getAll: (filtros = {}) => {
    let sql = `
      SELECT p.*, c.nombre AS categoria
      FROM productos p
      LEFT JOIN categorias c ON p.categoria_id = c.id
      WHERE p.activo = 1`;
    const params = [];

    if (filtros.busqueda) {
      sql += ' AND p.nombre LIKE ?';
      params.push(`%${filtros.busqueda}%`);
    }
    if (filtros.categoria_id) {
      sql += ' AND p.categoria_id = ?';
      params.push(filtros.categoria_id);
    }

    sql += ' ORDER BY p.id DESC';
    return db.query(sql, params);
  },

  getAllAdmin: () =>
    db.query(`
      SELECT p.*, c.nombre AS categoria
      FROM productos p
      LEFT JOIN categorias c ON p.categoria_id = c.id
      ORDER BY p.id DESC`),

  getById: (id) =>
    db.query(`
      SELECT p.*, c.nombre AS categoria
      FROM productos p
      LEFT JOIN categorias c ON p.categoria_id = c.id
      WHERE p.id = ?`, [id]),

  create: (data) => db.query('INSERT INTO productos SET ?', [data]),

  update: (id, data) => db.query('UPDATE productos SET ? WHERE id = ?', [data, id]),

  delete: (id) => db.query('UPDATE productos SET activo = 0 WHERE id = ?', [id]),

  actualizarStock: (id, cantidad) =>
    db.query('UPDATE productos SET stock = stock - ? WHERE id = ? AND stock >= ?', [
      cantidad,
      id,
      cantidad,
    ]),
};

module.exports = Producto;
