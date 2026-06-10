<template>
  <div class="cart-page">
    <div class="page-header">
      <h1>Your Bag 🛍️</h1>
      <p v-if="cartStore.items.length > 0">{{ cartStore.totalItems }} items ready to checkout</p>
    </div>

    <div v-if="cartStore.items.length > 0" class="cart-layout">
      <div class="cart-items">
        <div class="cart-item" v-for="item in cartStore.items" :key="item.key">
          <img :src="item.image" :alt="item.name" class="item-img" />
          <div class="item-details">
            <div class="item-top">
              <div>
                <p class="item-cat">{{ item.category }}</p>
                <h3 class="item-name">{{ item.name }}</h3>
                <p class="item-meta">Size: <strong>{{ item.size }}</strong></p>
              </div>
              <button class="remove-btn" @click="cartStore.removeItem(item.key)">✕</button>
            </div>
            <div class="item-bottom">
              <div class="qty-ctrl">
                <button @click="cartStore.updateQty(item.key, -1)">−</button>
                <span>{{ item.qty }}</span>
                <button @click="cartStore.updateQty(item.key, 1)">+</button>
              </div>
              <p class="item-price">${{ (item.price * item.qty).toFixed(2) }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="order-summary">
        <h2>Order Summary</h2>
        <div class="summary-rows">
          <div class="summary-row">
            <span>Subtotal ({{ cartStore.totalItems }} items)</span>
            <span>${{ cartStore.totalPrice.toFixed(2) }}</span>
          </div>
          <div class="summary-row">
            <span>Shipping</span>
            <span :class="cartStore.totalPrice >= 80 ? 'free' : ''">
              {{ cartStore.totalPrice >= 80 ? 'FREE 🚀' : '$9.99' }}
            </span>
          </div>
          <div class="summary-row" v-if="cartStore.totalPrice < 80">
            <span class="free-note">Add ${{ (80 - cartStore.totalPrice).toFixed(2) }} more for free shipping!</span>
          </div>
        </div>

        <div class="promo-wrap">
          <input type="text" placeholder="Promo code 🏷️" v-model="promoCode" class="promo-input" />
          <button class="promo-btn" @click="applyPromo">Apply</button>
        </div>
        <div v-if="promoMsg" class="promo-msg" :class="promoValid ? 'valid' : 'invalid'">
          {{ promoMsg }}
        </div>

        <div class="total-row">
          <span>Total</span>
          <span class="total-amount">${{ finalTotal.toFixed(2) }}</span>
        </div>

        <button class="checkout-btn" @click="checkout">
          Checkout Now →
        </button>
        <router-link to="/products" class="continue-link">← Continue Shopping</router-link>

        <div class="trust-badges">
          <span>🔒 Secure Checkout</span>
          <span>💳 All Cards Accepted</span>
          <span>🔄 Free Returns</span>
        </div>
      </div>
    </div>

    <!-- EMPTY STATE -->
    <div v-else class="empty-cart">
      <div class="empty-icon">🛒</div>
      <h2>Your bag is empty</h2>
      <p>Looks like you haven't added anything yet. Let's fix that.</p>
      <router-link to="/products" class="btn-primary">Shop Now 🔥</router-link>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { useCartStore } from '../Store/Productstore.js'

export default {
  name: 'CartView',
  setup() {
    const cartStore = useCartStore()
    const promoCode = ref('')
    const promoMsg = ref('')
    const promoValid = ref(false)
    const discount = ref(0)

    const finalTotal = computed(() => {
      const shipping = cartStore.totalPrice >= 80 ? 0 : 9.99
      return Math.max(0, cartStore.totalPrice + shipping - discount.value)
    })

    const applyPromo = () => {
      const code = promoCode.value.toUpperCase().trim()
      if (code === 'GENZGENT10') {
        discount.value = cartStore.totalPrice * 0.1
        promoValid.value = true
        promoMsg.value = '✅ 10% off applied!'
      } else if (code === 'DRIP20') {
        discount.value = cartStore.totalPrice * 0.2
        promoValid.value = true
        promoMsg.value = '✅ 20% off applied! You\'re officially dripped.'
      } else {
        discount.value = 0
        promoValid.value = false
        promoMsg.value = '❌ Invalid promo code'
      }
    }

    const checkout = () => {
      alert('🚀 Checkout coming soon! Your bag has been saved.')
    }

    return { cartStore, promoCode, promoMsg, promoValid, finalTotal, applyPromo, checkout }
  }
}
</script>

<style scoped>
.cart-page {
  max-width: 1280px;
  margin: 0 auto;
  padding: 120px 24px 80px;
}
.page-header { margin-bottom: 40px; }
.page-header h1 {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(2.5rem, 5vw, 4rem);
  letter-spacing: 2px;
}
.page-header p { color: var(--muted); }

.cart-layout {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 40px;
  align-items: start;
}

.cart-items { display: flex; flex-direction: column; gap: 16px; }
.cart-item {
  display: flex;
  gap: 20px;
  padding: 20px;
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 16px;
}
.item-img { width: 120px; height: 140px; object-fit: cover; border-radius: 10px; flex-shrink: 0; }
.item-details { flex: 1; display: flex; flex-direction: column; justify-content: space-between; }
.item-top { display: flex; justify-content: space-between; align-items: flex-start; }
.item-cat { font-size: 0.7rem; color: var(--muted); text-transform: uppercase; letter-spacing: 1.5px; }
.item-name { font-weight: 700; font-size: 1rem; margin: 4px 0; }
.item-meta { font-size: 0.8rem; color: var(--muted); }
.remove-btn { color: var(--muted); font-size: 0.9rem; transition: color 0.2s; }
.remove-btn:hover { color: #ff4444; }

.item-bottom { display: flex; align-items: center; justify-content: space-between; }
.qty-ctrl {
  display: flex; align-items: center; gap: 14px;
  background: rgba(255,255,255,0.05); border-radius: 8px; padding: 6px 12px;
}
.qty-ctrl button { color: var(--white); font-size: 1.1rem; }
.qty-ctrl button:hover { color: var(--accent); }
.qty-ctrl span { font-weight: 700; min-width: 20px; text-align: center; }
.item-price { font-family: 'Bebas Neue', sans-serif; font-size: 1.6rem; color: var(--accent); }

/* SUMMARY */
.order-summary {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 28px;
  position: sticky;
  top: 100px;
}
.order-summary h2 {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 1.6rem;
  letter-spacing: 1px;
  margin-bottom: 20px;
}
.summary-rows { display: flex; flex-direction: column; gap: 12px; margin-bottom: 20px; }
.summary-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.9rem;
  color: var(--muted);
}
.free { color: var(--accent); font-weight: 700; }
.free-note { font-size: 0.75rem; color: var(--accent); }

.promo-wrap { display: flex; gap: 8px; margin-bottom: 8px; }
.promo-input {
  flex: 1;
  background: rgba(255,255,255,0.05);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 10px 14px;
  color: var(--white);
  font-family: 'Space Grotesk', sans-serif;
  font-size: 0.85rem;
}
.promo-input::placeholder { color: var(--muted); }
.promo-btn {
  padding: 10px 16px;
  background: var(--border);
  border-radius: 8px;
  color: var(--white);
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: background 0.2s;
}
.promo-btn:hover { background: rgba(200,241,53,0.2); }
.promo-msg { font-size: 0.78rem; margin-bottom: 12px; }
.promo-msg.valid { color: var(--accent); }
.promo-msg.invalid { color: #ff6666; }

.total-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid var(--border);
  padding-top: 16px;
  margin: 16px 0;
  font-weight: 700;
}
.total-amount {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 2rem;
  color: var(--accent);
}
.checkout-btn {
  width: 100%;
  padding: 16px;
  background: var(--accent);
  color: var(--black);
  border-radius: 12px;
  font-weight: 700;
  font-size: 1rem;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: all 0.2s;
  margin-bottom: 12px;
}
.checkout-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(200,241,53,0.3); }
.continue-link {
  display: block;
  text-align: center;
  font-size: 0.8rem;
  color: var(--muted);
  transition: color 0.2s;
}
.continue-link:hover { color: var(--white); }

.trust-badges {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid var(--border);
  gap: 8px;
  flex-wrap: wrap;
}
.trust-badges span { font-size: 0.65rem; color: var(--muted); letter-spacing: 0.5px; }

/* EMPTY */
.empty-cart {
  min-height: 60vh;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  gap: 16px; text-align: center;
}
.empty-icon { font-size: 5rem; }
.empty-cart h2 { font-family: 'Bebas Neue', sans-serif; font-size: 2.5rem; letter-spacing: 2px; }
.empty-cart p { color: var(--muted); }
.btn-primary {
  display: inline-block;
  padding: 14px 32px;
  background: var(--accent);
  color: var(--black);
  border-radius: 10px;
  font-weight: 700;
  font-size: 0.9rem;
  margin-top: 8px;
  transition: all 0.2s;
}
.btn-primary:hover { transform: translateY(-2px); }

@media (max-width: 900px) {
  .cart-layout { grid-template-columns: 1fr; }
  .order-summary { position: static; }
}
</style>
