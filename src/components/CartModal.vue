<template>
  <div class="cart-overlay" @click.self="cartStore.closeCart()">
    <div class="cart-drawer">
      <div class="cart-header">
        <h2>Your Bag 🛍️ <span class="item-count">{{ cartStore.totalItems }} items</span></h2>
        <button class="close-btn" @click="cartStore.closeCart()">✕</button>
      </div>

      <div class="cart-body" v-if="cartStore.items.length > 0">
        <div class="cart-item" v-for="item in cartStore.items" :key="item.key">
          <img :src="item.image" :alt="item.name" class="item-img" />
          <div class="item-info">
            <p class="item-name">{{ item.name }}</p>
            <p class="item-meta">Size: {{ item.size }}</p>
            <div class="item-bottom">
              <div class="qty-ctrl">
                <button @click="cartStore.updateQty(item.key, -1)">−</button>
                <span>{{ item.qty }}</span>
                <button @click="cartStore.updateQty(item.key, 1)">+</button>
              </div>
              <p class="item-price">${{ (item.price * item.qty).toFixed(2) }}</p>
              <button class="remove-btn" @click="cartStore.removeItem(item.key)">🗑️</button>
            </div>
          </div>
        </div>
      </div>

      <div class="cart-empty" v-else>
        <p class="empty-icon">👜</p>
        <p>Your bag is empty.</p>
        <p class="empty-sub">Go cop something good.</p>
        <router-link to="/products" class="shop-btn" @click="cartStore.closeCart()">Shop Now</router-link>
      </div>

      <div class="cart-footer" v-if="cartStore.items.length > 0">
        <div class="total-row">
          <span>Total</span>
          <span class="total-amount">${{ cartStore.totalPrice.toFixed(2) }}</span>
        </div>
        <router-link to="/cart" class="checkout-btn" @click="cartStore.closeCart()">
          View Cart & Checkout →
        </router-link>
        <button class="clear-btn" @click="cartStore.clearCart()">Clear Cart</button>
      </div>
    </div>
  </div>
</template>

<script>
import { useCartStore } from '../Store/Productstore.js'
export default {
  name: 'CartModal',
  setup() {
    const cartStore = useCartStore()
    return { cartStore }
  }
}
</script>

<style scoped>
.cart-overlay {
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.7);
  z-index: 2000;
  backdrop-filter: blur(4px);
}
.cart-drawer {
  position: absolute;
  top: 0; right: 0; bottom: 0;
  width: 420px;
  max-width: 100vw;
  background: #111;
  border-left: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  animation: slideIn 0.3s ease;
}
@keyframes slideIn {
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
}
.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  border-bottom: 1px solid var(--border);
}
.cart-header h2 {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 1.4rem;
  letter-spacing: 1px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.item-count {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 0.75rem;
  color: var(--accent);
  background: rgba(200,241,53,0.1);
  padding: 2px 8px;
  border-radius: 20px;
  letter-spacing: 0.5px;
}
.close-btn {
  color: var(--muted);
  font-size: 1rem;
  transition: color 0.2s;
}
.close-btn:hover { color: var(--white); }

.cart-body {
  flex: 1;
  overflow-y: auto;
  padding: 16px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.cart-item {
  display: flex;
  gap: 14px;
  padding: 14px;
  background: var(--card-bg);
  border-radius: 12px;
  border: 1px solid var(--border);
}
.item-img {
  width: 80px; height: 90px;
  object-fit: cover;
  border-radius: 8px;
  flex-shrink: 0;
}
.item-info { flex: 1; display: flex; flex-direction: column; gap: 4px; }
.item-name { font-weight: 600; font-size: 0.9rem; line-height: 1.3; }
.item-meta { font-size: 0.75rem; color: var(--muted); }
.item-bottom {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: auto;
  padding-top: 8px;
}
.qty-ctrl {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255,255,255,0.05);
  border-radius: 8px;
  padding: 4px 8px;
}
.qty-ctrl button {
  color: var(--white);
  font-size: 1rem;
  width: 20px;
  transition: color 0.2s;
}
.qty-ctrl button:hover { color: var(--accent); }
.qty-ctrl span { font-weight: 600; font-size: 0.9rem; min-width: 16px; text-align: center; }
.item-price { font-weight: 700; color: var(--accent); font-size: 0.95rem; margin-left: auto; }
.remove-btn { font-size: 0.9rem; opacity: 0.5; transition: opacity 0.2s; }
.remove-btn:hover { opacity: 1; }

.cart-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: var(--muted);
}
.empty-icon { font-size: 3rem; }
.empty-sub { font-size: 0.85rem; }
.shop-btn {
  margin-top: 16px;
  padding: 12px 28px;
  background: var(--accent);
  color: var(--black);
  border-radius: 8px;
  font-weight: 700;
  font-size: 0.85rem;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.cart-footer {
  padding: 20px 24px;
  border-top: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.total-row {
  display: flex;
  justify-content: space-between;
  font-weight: 600;
}
.total-amount {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 1.4rem;
  color: var(--accent);
  letter-spacing: 1px;
}
.checkout-btn {
  display: block;
  padding: 16px;
  background: var(--accent);
  color: var(--black);
  text-align: center;
  border-radius: 10px;
  font-weight: 700;
  font-size: 0.9rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  transition: opacity 0.2s;
}
.checkout-btn:hover { opacity: 0.9; }
.clear-btn {
  text-align: center;
  font-size: 0.75rem;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 1px;
  transition: color 0.2s;
}
.clear-btn:hover { color: var(--white); }
</style>
