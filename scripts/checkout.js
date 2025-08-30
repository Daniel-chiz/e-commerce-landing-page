//  Handles checkout form and order summary

// Load order summary
function loadOrderSummary() {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const summary = document.getElementById('order-summary');
  const totalEl = document.getElementById('order-total');
  if (!summary) return;
  if (cart.length === 0) {
    summary.innerHTML = '<li class="list-group-item text-center">Your cart is empty.</li>';
    totalEl.textContent = '$0.00';
    return;
  }
  let total = 0;
  summary.innerHTML = cart.map(item => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    return `<li class="list-group-item d-flex justify-content-between align-items-center">
      <span>${item.title} <span class="badge bg-secondary ms-2">x${item.quantity}</span></span>
      <span>$${itemTotal.toFixed(2)}</span>
    </li>`;
  }).join('');
  totalEl.textContent = `$${total.toFixed(2)}`;
}

// This is Handle same as billing
function handleSameAsBilling() {
  const same = document.getElementById('same-as-billing');
  const shippingFields = document.getElementById('shipping-fields');
  if (same.checked) {
    shippingFields.style.display = 'none';
  } else {
    shippingFields.style.display = 'block';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadOrderSummary();
  handleSameAsBilling();
  document.getElementById('same-as-billing').addEventListener('change', handleSameAsBilling);
  document.getElementById('checkout-form').addEventListener('submit', function(e) {
    e.preventDefault();
    // Simulate order placement
    alert('Order placed successfully!');
    localStorage.removeItem('cart');
    window.location.href = 'index.html';
  });
});
