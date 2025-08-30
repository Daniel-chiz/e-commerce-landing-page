// product.js this takes care of product details and add to cart

const API_URL = 'https://api.escuelajs.co/api/v1/products';

// Get product ID from URL
function getProductId() {
  const params = new URLSearchParams(window.location.search);
  return params.get('id');
}

// This is the Fetch and display product details
async function loadProductDetails() {
  const id = getProductId();
  if (!id) return;
  try {
    const res = await fetch(`${API_URL}/${id}`);
    const product = await res.json();
    document.getElementById('product-title').textContent = product.title;
    document.getElementById('product-description').textContent = product.description;
    document.getElementById('product-price').textContent = `$${product.price}`;
  
    const fallbackImages = [
      'https://i.imgur.com/mp3rUty.jpeg',
      'https://i.imgur.com/9LFjwpI.jpeg',
      'https://i.imgur.com/R3iobJA.jpeg',
      'https://i.imgur.com/wXuQ7bm.jpeg'
    ];
    const images = Array.isArray(product.images) ? product.images : [product.images || product.image];
    document.getElementById('product-images').innerHTML = images.map((img, i) => `
      <div class="carousel-item${i === 0 ? ' active' : ''}">
        <img src="${img}" class="d-block w-100" alt="${product.title}" style="height:350px;object-fit:contain;" onerror="this.onerror=null;this.src='${fallbackImages[i % fallbackImages.length]}';">
      </div>
    `).join('');


    // Add to cart button
    document.getElementById('add-to-cart-btn').onclick = () => addToCart(product);
  } catch (e) {
    document.querySelector('main').innerHTML = '<div class="alert alert-danger">Product not found.</div>';
  }
}

// Add product to cart
function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const idx = cart.findIndex(item => item.id === product.id);


  // Use first image for cart
  const image = Array.isArray(product.images) ? product.images[0] : (product.images || product.image);
  if (idx > -1) {
    cart[idx].quantity += 1;
  } else {
    cart.push({ id: product.id, title: product.title, price: product.price, image: image, quantity: 1 });
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  alert('Added to cart!');
  updateCartCount();
}

// Update cart count in header
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('#cart-count').forEach(el => el.textContent = count);
}

document.addEventListener('DOMContentLoaded', () => {
  loadProductDetails();
  updateCartCount();
});
