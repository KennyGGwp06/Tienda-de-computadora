const db = require('../db');

const Usuario = {
  buscarPorEmail: (email) =>
    db.query('SELECT * FROM usuarios WHERE email = ?', [email]),

  buscarPorId: (id) =>
    db.query('SELECT id, nombre, email, rol, created_at FROM usuarios WHERE id = ?', [id]),

  crear: (data) =>
    db.query('INSERT INTO usuarios SET ?', [data]),
};

module.exports = Usuario;
