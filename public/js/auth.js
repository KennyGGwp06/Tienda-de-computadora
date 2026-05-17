function obtenerUsuario() {
  const raw = localStorage.getItem('usuario');
  return raw ? JSON.parse(raw) : null;
}

function estaLogueado() {
  return !!localStorage.getItem('token');
}

function esAdmin() {
  const u = obtenerUsuario();
  return u?.rol === 'admin';
}

function cerrarSesion() {
  localStorage.removeItem('token');
  localStorage.removeItem('usuario');
  window.location.href = '/views/login.html';
}

function actualizarNavbar() {
  const navAuth = document.getElementById('nav-auth');
  if (!navAuth) return;

  const usuario = obtenerUsuario();
  if (usuario) {
    navAuth.innerHTML = `
      <span class="text-sm text-blue-100 hidden sm:inline">Hola, ${usuario.nombre}</span>
      ${usuario.rol === 'admin' ? '<a href="/views/admin/dashboard.html" class="hover:text-blue-200 transition text-sm">Admin</a>' : ''}
      <button onclick="cerrarSesion()" class="bg-red-500 hover:bg-red-600 px-3 py-1.5 rounded-lg text-sm font-medium transition">Salir</button>
    `;
  } else {
    navAuth.innerHTML = `
      <a href="/views/login.html" class="bg-white text-blue-800 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-blue-50 transition">Ingresar</a>
    `;
  }
}

async function actualizarContadorCarrito() {
  const el = document.getElementById('cart-count');
  if (!el) return;

  if (!estaLogueado()) {
    el.textContent = '0';
    return;
  }

  try {
    const res = await api.get('/carrito/count');
    if (res.success) {
      el.textContent = res.data.total;
    }
  } catch {
    el.textContent = '0';
  }
}

function requiereLogin(redirigir = true) {
  if (!estaLogueado()) {
    if (redirigir) {
      sessionStorage.setItem('redirectAfterLogin', window.location.pathname);
      window.location.href = '/views/login.html';
    }
    return false;
  }
  return true;
}

function requiereAdmin() {
  if (!requiereLogin()) return false;
  if (!esAdmin()) {
    window.location.href = '/views/index.html';
    return false;
  }
  return true;
}

document.addEventListener('DOMContentLoaded', () => {
  actualizarNavbar();
  actualizarContadorCarrito();
});
