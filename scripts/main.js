// main.js - ShopEasy landing page logic using provided API endpoints

// Fetch and display featured products
async function loadFeaturedProducts() {
  const featuredContainer = document.getElementById('featured-products');
  if (!featuredContainer) return;
  try {
    const res = await fetch('https://api.escuelajs.co/api/v1/products');
    const products = await res.json();
    const fallbackImages = [
      'https://i.imgur.com/mp3rUty.jpeg',
      'https://i.imgur.com/9LFjwpI.jpeg',
      'https://i.imgur.com/R3iobJA.jpeg',
      'https://i.imgur.com/wXuQ7bm.jpeg'
    ];
    featuredContainer.innerHTML = products.slice(0, 8).map((product, idx) => {
      let image = Array.isArray(product.images) ? product.images[0] : (product.images || product.image);
      const fallback = fallbackImages[idx % fallbackImages.length];
      return `
      <div class="col-12 col-md-6 col-lg-3 mb-4">
        <div class="card h-100 product-card shadow-sm border-0">
          <img src="${image}" class="card-img-top p-3" alt="${product.title}" style="height:200px;object-fit:contain;" onerror="this.onerror=null;this.src='${fallback}';">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">${product.title}</h5>
            <p class="card-text text-truncate">${product.description}</p>
            <div class="mt-auto d-flex flex-column gap-2">
              <span class="fw-bold text-primary">$${product.price}</span>
              <button class="btn btn-success btn-sm add-to-cart-btn w-100" data-id="${product.id}">Add to Cart</button>
              <a href="product.html?id=${product.id}" class="btn btn-outline-primary btn-sm w-100">View</a>
            </div>
          </div>
        </div>
      </div>
      `;
    }).join('');
    
    // Add event listeners for Add to Cart buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
      btn.addEventListener('click', async function() {
        const id = this.getAttribute('data-id');
        const res = await fetch(`https://api.escuelajs.co/api/v1/products/${id}`);
        const product = await res.json();
        let cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const idx = cart.findIndex(item => item.id === product.id);
        const image = Array.isArray(product.images) ? product.images[0] : (product.images || product.image);
        if (idx > -1) {
          cart[idx].quantity += 1;
        } else {
          cart.push({ id: product.id, title: product.title, price: product.price, image: image, quantity: 1 });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        this.textContent = 'Added!';
        this.classList.remove('btn-success');
        this.classList.add('btn-secondary');
        setTimeout(() => {
          this.textContent = 'Add to Cart';
          this.classList.remove('btn-secondary');
          this.classList.add('btn-success');
        }, 1200);
      });
    });
  } catch (e) {
    featuredContainer.innerHTML = '<div class="col-12 text-center text-danger">Failed to load products.</div>';
  }
}

// Fetch and display categories in the categories section
async function loadCategories() {
  const categoriesSection = document.getElementById('categories-section');
  if (!categoriesSection) return;
  try {
    const res = await fetch('https://api.escuelajs.co/api/v1/categories');
    let categories = await res.json();
    if (!Array.isArray(categories) || categories.length === 0) {
      categoriesSection.innerHTML = '<div class="col-12 text-center text-warning">No categories found.</div>';
      return;
    }
    const fallback = 'https://i.imgur.com/mp3rUty.jpeg';
    categoriesSection.innerHTML = categories.map(category => `
      <div class="col-6 col-md-3">
        <a href="#shop" class="text-decoration-none category-card">
          <div class="card h-100 text-center border-0 shadow-sm category-hover">
            <div class="card-body py-4">
              <img src="${category.image || fallback}" alt="${category.name}" style="width:48px;height:48px;object-fit:contain;" class="mb-2" onerror="this.onerror=null;this.src='${fallback}';"/>
              <h5 class="card-title text-dark">${category.name}</h5>
              <p class="text-muted small">${category.description || ''}</p>
            </div>
          </div>
        </a>
      </div>
    `).join('');
  } catch (e) {
    categoriesSection.innerHTML = '<div class="col-12 text-center text-danger">Failed to load categories.</div>';
  }
}

// Update for cart count in the header
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('#cart-count').forEach(el => el.textContent = count);
}

document.addEventListener('DOMContentLoaded', () => {
  loadFeaturedProducts();
  updateCartCount();
  loadCategories();
});

// main.js - Handles landing page product fetching and cart count

const API_URL = 'https://api.escuelajs.co/api/v1/products'; // Platzi Fake API endpoint
// Fetch and display featured products
async function loadFeaturedProducts() {
  const featuredContainer = document.getElementById('featured-products');
  if (!featuredContainer) return;
  try {
    const res = await fetch('https://api.escuelajs.co/api/v1/products');
    const products = await res.json();
    const fallbackImages = [
      'https://i.imgur.com/mp3rUty.jpeg',
      'https://i.imgur.com/9LFjwpI.jpeg',
      'https://i.imgur.com/R3iobJA.jpeg',
      'https://i.imgur.com/wXuQ7bm.jpeg'
    ];
    featuredContainer.innerHTML = products.slice(0, 8).map((product, idx) => {
      let image = Array.isArray(product.images) ? product.images[0] : (product.images || product.image);
      const fallback = fallbackImages[idx % fallbackImages.length];
      return `
      <div class="col-12 col-md-6 col-lg-3 mb-4">
        <div class="card h-100 product-card shadow-sm border-0">
          <img src="${image}" class="card-img-top p-3" alt="${product.title}" style="height:200px;object-fit:contain;" onerror="this.onerror=null;this.src='${fallback}';">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">${product.title}</h5>
            <p class="card-text text-truncate">${product.description}</p>
            <div class="mt-auto d-flex flex-column gap-2">
              <span class="fw-bold text-primary">$${product.price}</span>
              <button class="btn btn-success btn-sm add-to-cart-btn w-100" data-id="${product.id}">Add to Cart</button>
              <a href="product.html?id=${product.id}" class="btn btn-outline-primary btn-sm w-100">View</a>
            </div>
          </div>
        </div>
      </div>
      `;
    }).join('');
    // Add event listeners for Add to Cart buttons
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
      btn.addEventListener('click', async function() {
        const id = this.getAttribute('data-id');
        const res = await fetch(`https://api.escuelajs.co/api/v1/products/${id}`);
        const product = await res.json();
        let cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const idx = cart.findIndex(item => item.id === product.id);
        const image = Array.isArray(product.images) ? product.images[0] : (product.images || product.image);
        if (idx > -1) {
          cart[idx].quantity += 1;
        } else {
          cart.push({ id: product.id, title: product.title, price: product.price, image: image, quantity: 1 });
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        this.textContent = 'Added!';
        this.classList.remove('btn-success');
        this.classList.add('btn-secondary');
        setTimeout(() => {
          this.textContent = 'Add to Cart';
          this.classList.remove('btn-secondary');
          this.classList.add('btn-success');
        }, 1200);
      });
    });
  } catch (e) {
    featuredContainer.innerHTML = '<div class="col-12 text-center text-danger">Failed to load products.</div>';
  }
}


// Update for cart count in the header
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('#cart-count').forEach(el => el.textContent = count);
}


// Fetch and display categories in the categories section
async function loadCategories() {
  const categoriesSection = document.getElementById('categories-section');
  if (!categoriesSection) return;
  try {
    const res = await fetch('https://api.escuelajs.co/api/v1/categories');
        let categories = await res.json();
       
    categoriesSection.innerHTML = categories.map(category => `
      <div class="col-6 col-md-3">
        <a href="#shop" class="text-decoration-none category-card">
          <div class="card h-100 text-center border-0 shadow-sm category-hover">
            <div class="card-body py-4">
              <img src="${category.image}" alt="${category.name}" style="width:48px;height:48px;object-fit:contain;" class="mb-2"/>
              <h5 class="card-title text-dark">${category.name}</h5>
              <p class="text-muted small">${category.description || ''}</p>
            </div>
          </div>
        </a>
      </div>
    `).join('');
  } catch (e) {
    categoriesSection.innerHTML = '<div class="col-12 text-center text-danger">Failed to load categories.</div>';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadFeaturedProducts();
  updateCartCount();
  loadCategories();
});

// Add hover effect for product cards and add-to-cart button
const style = document.createElement('style');
style.innerHTML = `
  .product-card:hover {
    box-shadow: 0 8px 32px rgba(40,167,69,0.15), 0 2px 8px rgba(0,0,0,0.08);
    transform: translateY(-4px) scale(1.03);
    transition: all 0.2s;
  }
  .add-to-cart-btn {
    background: linear-gradient(90deg, #28a745 60%, #218838 100%);
    border: none;
    color: #fff;
    font-weight: 600;
    transition: background 0.2s, box-shadow 0.2s;
  }
  .add-to-cart-btn:hover {
    background: linear-gradient(90deg, #218838 60%, #28a745 100%);
    box-shadow: 0 2px 8px rgba(40,167,69,0.15);
    color: #fff;
  }
`;
document.head.appendChild(style);








