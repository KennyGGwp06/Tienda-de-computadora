require('dotenv').config();
const bcrypt = require('bcryptjs');
const db = require('../db');

async function seed() {
  const email = 'admin@tiendapc.com';
  const password = 'admin123';
  const [existentes] = await db.query('SELECT id FROM usuarios WHERE email = ?', [email]);
  if (existentes.length > 0) {
    console.log('Admin ya existe:', email);
    process.exit(0);
  }
  const password_hash = await bcrypt.hash(password, 10);
  await db.query('INSERT INTO usuarios SET ?', [
    { nombre: 'Administrador', email, password_hash, rol: 'admin' },
  ]);
  console.log('Admin creado:', email, '/', password);
  process.exit(0);
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
