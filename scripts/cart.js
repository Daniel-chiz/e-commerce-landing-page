// cart.js - Handles cart page logic

const API_URL = 'https://api.escuelajs.co/api/v1/products';

// Load cart items
function loadCart() {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const tbody = document.getElementById('cart-items');
  const subtotalEl = document.getElementById('cart-subtotal');
  const totalEl = document.getElementById('cart-total');
  if (!tbody) return;
  if (cart.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center">Your cart is empty.</td></tr>';
    subtotalEl.textContent = totalEl.textContent = '$0.00';
    return;
  }
  let subtotal = 0;
  tbody.innerHTML = cart.map(item => {
    const total = item.price * item.quantity;
    subtotal += total;
    return `<tr>
      <td><img src="${item.image}" alt="${item.title}" width="50" style="object-fit:contain;"></td>
      <td>${item.title}</td>
      <td>$${item.price}</td>
      <td><input type="number" min="1" value="${item.quantity}" class="form-control form-control-sm w-50 mx-auto" onchange="updateQuantity(${item.id}, this.value)"></td>
      <td>$${total.toFixed(2)}</td>
      <td><button class="btn btn-danger btn-sm" onclick="removeFromCart(${item.id})">Remove</button></td>
    </tr>`;
  }).join('');
  subtotalEl.textContent = totalEl.textContent = `$${subtotal.toFixed(2)}`;
}

// Update quantity
function updateQuantity(id, qty) {
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');
  qty = parseInt(qty);
  if (qty < 1) return;
  const idx = cart.findIndex(item => item.id === id);
  if (idx > -1) {
    cart[idx].quantity = qty;
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
    updateCartCount();
  }
}

// Remove item
function removeFromCart(id) {
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');
  cart = cart.filter(item => item.id !== id);
  localStorage.setItem('cart', JSON.stringify(cart));
  loadCart();
  updateCartCount();
}

// Update cart count in header
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('#cart-count').forEach(el => el.textContent = count);
}

document.addEventListener('DOMContentLoaded', () => {
  loadCart();
  updateCartCount();
});
