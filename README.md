# Tienda-de-computadora

Tienda en línea de computadoras y accesorios. Backend con **Node.js**, **Express** y **MySQL**; frontend con HTML, CSS y JavaScript.

## Requisitos

- Node.js 18+
- MySQL 8+

## Instalación

```bash
npm install
cp .env.example .env
# Editar .env con tus credenciales de MySQL
mysql -u root -p < database/schema.sql
npm run seed:admin
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Admin por defecto

Tras ejecutar `npm run seed:admin`:

- Email: `admin@tiendapc.com`
- Contraseña: `admin123`

## Estructura

- `server.js` — servidor Express
- `database/schema.sql` — tablas y datos de ejemplo
- `routes/` / `controllers/` / `models/` — API REST
- `views/` — páginas de la tienda y panel admin
- `public/` — CSS, JS e imágenes
