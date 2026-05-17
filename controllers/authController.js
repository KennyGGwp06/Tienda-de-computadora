const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

exports.registro = async (req, res) => {
  try {
    const { nombre, email, password } = req.body;
    if (!nombre || !email || !password) {
      return res.status(400).json({ success: false, error: 'Todos los campos son obligatorios' });
    }
    if (password.length < 6) {
      return res.status(400).json({ success: false, error: 'La contraseña debe tener al menos 6 caracteres' });
    }

    const [existentes] = await Usuario.buscarPorEmail(email);
    if (existentes.length > 0) {
      return res.status(400).json({ success: false, error: 'El email ya está registrado' });
    }

    const password_hash = await bcrypt.hash(password, 10);
    const [resultado] = await Usuario.crear({
      nombre,
      email,
      password_hash,
      rol: 'cliente',
    });

    const token = jwt.sign(
      { id: resultado.insertId, email, rol: 'cliente', nombre },
      process.env.JWT_SECRET || 'tienda_pc_secret',
      { expiresIn: '7d' }
    );

    res.status(201).json({
      success: true,
      data: { token, usuario: { id: resultado.insertId, nombre, email, rol: 'cliente' } },
      message: 'Registro exitoso',
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Error al registrar usuario' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Email y contraseña son obligatorios' });
    }

    const [usuarios] = await Usuario.buscarPorEmail(email);
    if (usuarios.length === 0) {
      return res.status(401).json({ success: false, error: 'Credenciales incorrectas' });
    }

    const usuario = usuarios[0];
    const valido = await bcrypt.compare(password, usuario.password_hash);
    if (!valido) {
      return res.status(401).json({ success: false, error: 'Credenciales incorrectas' });
    }

    const token = jwt.sign(
      { id: usuario.id, email: usuario.email, rol: usuario.rol, nombre: usuario.nombre },
      process.env.JWT_SECRET || 'tienda_pc_secret',
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      data: {
        token,
        usuario: { id: usuario.id, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol },
      },
      message: 'Login exitoso',
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Error al iniciar sesión' });
  }
};

exports.perfil = async (req, res) => {
  try {
    const [usuarios] = await Usuario.buscarPorId(req.usuario.id);
    if (usuarios.length === 0) {
      return res.status(404).json({ success: false, error: 'Usuario no encontrado' });
    }
    res.json({ success: true, data: usuarios[0] });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Error al obtener perfil' });
  }
};
