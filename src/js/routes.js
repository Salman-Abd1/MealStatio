// Import Halaman-halaman User
// import LoginPage from '../pages/login.html';
// import HomeTabPage from '../pages/home-tab.html';
// import AccountTabPage from '../pages/account-tab.html';
// import PaymentQrPage from '../pages/payment-qr.html';

// --- IMPORT HALAMAN TENANT ---
// import TenantDashboardPage from '../pages/tenant-dashboard.html';
// import TenantMenuPage from '../pages/tenant-menu.html';
// import TenantOrdersPage from '../pages/tenant-orders.html';
// import TenantAccountPage from '../pages/tenant-account.html';

// --- IMPORT HALAMAN FORM MENU BARU ---
// import TenantMenuFormPage from '../pages/tenant-menu-form.html';

// import NotFoundPage from '../pages/404.html';

const routes = [
  // --- Rute User ---
  {
    path: '/login/',
    url: './pages/login.html',
  },
  {
    path: '/home/',
    url: './pages/home-tab.html',
  },
  {
    path: '/account/',
    url: './pages/account-tab.html',
  },
  {
    path: '/payment-qr/',
    url: './pages/payment-qr.html',
  },

  // --- RUTE TENANT ---
  {
    path: '/tenant/dashboard/',
    url: './pages/tenant-dashboard.html',
  },
  {
    path: '/tenant/orders/',
    url: './pages/tenant-orders.html',
  },
  {
    path: '/tenant/account/',
    url: './pages/tenant-account.html',
  },

  // --- RUTE KELOLA MENU (MODIFIKASI) ---
  {
    // Halaman list menu
    path: '/tenant/menu/',
    url: './pages/tenant-menu.html',
  },
  {
    // Rute BARU untuk 'Tambah'
    path: '/tenant/menu/add/',
    url: './pages/tenant-menu-form.html',
  },
  {
    // Rute BARU untuk 'Edit' (dengan :id)
    path: '/tenant/menu/edit/:id/',
    url: './pages/tenant-menu-form.html',
  },
];

export default routes;