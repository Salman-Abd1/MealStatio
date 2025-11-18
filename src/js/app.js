// MealStation App with Dummy Accounts
console.log('MealStation app starting...');

// Dummy user accounts
const dummyAccounts = {
  'user@mealstation.com': {
    password: 'user123',
    name: 'Ahmad Rahman',
    role: 'user',
    email: 'user@mealstation.com'
  },
  'tenant@mealstation.com': {
    password: 'tenant123',
    name: 'Warung Nasi Ibu',
    role: 'tenant',
    email: 'tenant@mealstation.com'
  },
  'admin@mealstation.com': {
    password: 'admin123',
    name: 'Admin MealStation',
    role: 'admin',
    email: 'admin@mealstation.com'
  }
};

// Current logged in user
let currentUser = null;

// Initialize app
function initApp() {
  console.log('App initialized successfully');

  // Setup event listeners
  setupEventListeners();

  // Check if user is already logged in (from localStorage)
  const savedUser = localStorage.getItem('mealstation_user');
  if (savedUser) {
    currentUser = JSON.parse(savedUser);
    showHome();
  }
}

// Setup all event listeners
function setupEventListeners() {
  // Login form submission
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }
}

// Handle login
function handleLogin(e) {
  e.preventDefault();

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  // Check credentials
  const user = dummyAccounts[email];
  if (user && user.password === password) {
    currentUser = user;

    // Save to localStorage
    localStorage.setItem('mealstation_user', JSON.stringify(user));

    console.log('Login successful:', user);
    showHome();
  } else {
    alert('Email atau password salah!');
  }
}

// Quick login for demo
function quickLogin(role) {
  let email = '';
  if (role === 'user') email = 'user@mealstation.com';
  else if (role === 'tenant') email = 'tenant@mealstation.com';
  else if (role === 'admin') email = 'admin@mealstation.com';

  if (email) {
    document.getElementById('email').value = email;
    document.getElementById('password').value = dummyAccounts[email].password;
    handleLogin(new Event('submit'));
  }
}

// Show login section
function showLogin() {
  document.getElementById('login-section').style.display = 'block';
  document.getElementById('home-section').style.display = 'none';
  document.getElementById('user-info').style.display = 'none';
}

// Show home section
function showHome() {
  if (!currentUser) {
    showLogin();
    return;
  }

  document.getElementById('login-section').style.display = 'none';
  document.getElementById('home-section').style.display = 'block';
  document.getElementById('user-info').style.display = 'block';

  // Update user info
  document.getElementById('user-name').textContent = currentUser.name;
  document.getElementById('user-email').textContent = currentUser.email;
  document.getElementById('user-role').textContent = getRoleDisplayName(currentUser.role);

  // Load dashboard content based on role
  loadDashboardContent();
}

// Get display name for role
function getRoleDisplayName(role) {
  const roleNames = {
    'user': 'Pelanggan',
    'tenant': 'Pemilik Warung',
    'admin': 'Administrator'
  };
  return roleNames[role] || role;
}

// Load dashboard content based on user role
function loadDashboardContent() {
  const dashboard = document.getElementById('dashboard-content');
  let content = '';

  if (currentUser.role === 'user') {
    content = `
      <div style="text-align: center; margin-bottom: 20px;">
        <h3>🍽️ Selamat Datang di MealStation!</h3>
        <p>Temukan makanan favorit Anda dari berbagai warung terdekat.</p>
      </div>

      <div style="background: #f8f9fa; padding: 15px; border-radius: 6px; margin-bottom: 15px;">
        <h4>🔍 Cari Makanan</h4>
        <p>Jelajahi berbagai menu dari warung sekitar kampus.</p>
        <button style="width: 100%; padding: 10px; background: #28a745; color: white; border: none; border-radius: 4px; cursor: pointer;">Cari Sekarang</button>
      </div>

      <div style="background: #fff3cd; padding: 15px; border-radius: 6px; margin-bottom: 15px;">
        <h4>🎉 Promo Hari Ini</h4>
        <p>Diskon 20% untuk semua menu di Warung Nasi Ibu!</p>
      </div>

      <div style="background: #d1ecf1; padding: 15px; border-radius: 6px;">
        <h4>📍 Warung Terdekat</h4>
        <ul style="list-style: none; padding: 0;">
          <li style="padding: 8px 0; border-bottom: 1px solid #dee2e6;">Warung Nasi Ibu - 200m</li>
          <li style="padding: 8px 0; border-bottom: 1px solid #dee2e6;">Kopi Senja - 350m</li>
          <li style="padding: 8px 0;">Snack Corner - 500m</li>
        </ul>
      </div>
    `;
  } else if (currentUser.role === 'tenant') {
    content = `
      <div style="text-align: center; margin-bottom: 20px;">
        <h3>🏪 Dashboard Warung</h3>
        <p>Kelola pesanan dan menu warung Anda.</p>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px;">
        <div style="background: #e3f2fd; padding: 15px; border-radius: 6px; text-align: center;">
          <h4>💰 Penjualan Hari Ini</h4>
          <p style="font-size: 24px; font-weight: bold; color: #007aff;">Rp 150.000</p>
        </div>
        <div style="background: #f8f9fa; padding: 15px; border-radius: 6px; text-align: center;">
          <h4>📦 Pesanan Baru</h4>
          <p style="font-size: 24px; font-weight: bold; color: #28a745;">5</p>
        </div>
      </div>

      <div style="background: #fff3cd; padding: 15px; border-radius: 6px; margin-bottom: 15px;">
        <h4>⚠️ Stok Menu Habis</h4>
        <p>Nasi Goreng Spesial - Stok: 0</p>
        <button style="padding: 8px 16px; background: #ffc107; color: black; border: none; border-radius: 4px; cursor: pointer;">Update Stok</button>
      </div>

      <div style="background: #d1ecf1; padding: 15px; border-radius: 6px;">
        <h4>📋 Pesanan Terbaru</h4>
        <div style="background: white; padding: 10px; border-radius: 4px; margin-bottom: 8px;">
          <strong>#001 - Ahmad Rahman</strong><br>
          <small>2x Nasi Goreng - Rp 50.000</small>
          <span style="float: right; background: #28a745; color: white; padding: 2px 8px; border-radius: 10px; font-size: 12px;">Siap Diambil</span>
        </div>
        <div style="background: white; padding: 10px; border-radius: 4px;">
          <strong>#002 - Siti Aminah</strong><br>
          <small>1x Kopi Hitam - Rp 15.000</small>
          <span style="float: right; background: #ffc107; color: black; padding: 2px 8px; border-radius: 10px; font-size: 12px;">Sedang Diproses</span>
        </div>
      </div>
    `;
  } else if (currentUser.role === 'admin') {
    content = `
      <div style="text-align: center; margin-bottom: 20px;">
        <h3>⚙️ Admin Panel</h3>
        <p>Kelola sistem MealStation.</p>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 15px; margin-bottom: 20px;">
        <div style="background: #e3f2fd; padding: 15px; border-radius: 6px; text-align: center;">
          <h4>👥 Total User</h4>
          <p style="font-size: 24px; font-weight: bold; color: #007aff;">1,234</p>
        </div>
        <div style="background: #f8f9fa; padding: 15px; border-radius: 6px; text-align: center;">
          <h4>🏪 Total Warung</h4>
          <p style="font-size: 24px; font-weight: bold; color: #28a745;">89</p>
        </div>
        <div style="background: #fff3cd; padding: 15px; border-radius: 6px; text-align: center;">
          <h4>📊 Total Pesanan</h4>
          <p style="font-size: 24px; font-weight: bold; color: #ffc107;">5,678</p>
        </div>
      </div>

      <div style="background: #d1ecf1; padding: 15px; border-radius: 6px; margin-bottom: 15px;">
        <h4>🔧 Manajemen Sistem</h4>
        <button style="margin-right: 10px; padding: 8px 16px; background: #007aff; color: white; border: none; border-radius: 4px; cursor: pointer;">Kelola User</button>
        <button style="margin-right: 10px; padding: 8px 16px; background: #28a745; color: white; border: none; border-radius: 4px; cursor: pointer;">Kelola Warung</button>
        <button style="padding: 8px 16px; background: #ffc107; color: black; border: none; border-radius: 4px; cursor: pointer;">Laporan</button>
      </div>

      <div style="background: #f8d7da; padding: 15px; border-radius: 6px;">
        <h4>⚠️ Sistem Alerts</h4>
        <p>• 3 warung belum diverifikasi</p>
        <p>• 12 pesanan pending lebih dari 30 menit</p>
        <p>• Server load: Normal</p>
      </div>
    `;
  }

  dashboard.innerHTML = content;
}

// Logout function
function logout() {
  currentUser = null;
  localStorage.removeItem('mealstation_user');
  showLogin();
}

// Make functions global so they can be called from HTML
window.showLogin = showLogin;
window.showHome = showHome;
window.logout = logout;
window.quickLogin = quickLogin;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initApp);