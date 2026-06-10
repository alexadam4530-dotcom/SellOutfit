<template>
  <nav class="navbar" :class="{ scrolled: isScrolled }">
    <div class="nav-inner">
      <router-link to="/" class="logo">
        <span class="logo-icon">👔</span>
        <span class="logo-text">GENZ<em>GENT</em></span>
      </router-link>

      <div class="nav-links" :class="{ open: menuOpen }">
        <router-link to="/" @click="menuOpen=false">Home</router-link>
        <router-link to="/products" @click="menuOpen=false">Shop</router-link>
        <router-link to="/about" @click="menuOpen=false">About</router-link>
      </div>

      <div class="nav-actions">
        <button class="cart-btn" @click="cartStore.toggleCart()">
          <span class="cart-icon">🛒</span>
          <span v-if="cartStore.totalItems > 0" class="cart-badge">{{ cartStore.totalItems }}</span>
        </button>
        <button class="burger" @click="menuOpen = !menuOpen">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </nav>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue'
import { useCartStore } from '../Store/Productstore.js'

export default {
  name: 'Navbar',
  setup() {
    const cartStore = useCartStore()
    const menuOpen = ref(false)
    const isScrolled = ref(false)

    const onScroll = () => { isScrolled.value = window.scrollY > 40 }
    onMounted(() => window.addEventListener('scroll', onScroll))
    onUnmounted(() => window.removeEventListener('scroll', onScroll))

    return { cartStore, menuOpen, isScrolled }
  }
}
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 1000;
  padding: 20px 0;
  transition: all 0.3s ease;
  border-bottom: 1px solid transparent;
}
.navbar.scrolled {
  background: rgba(10,10,10,0.96);
  backdrop-filter: blur(12px);
  padding: 12px 0;
  border-bottom-color: var(--border);
}
.nav-inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}
.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: 'Bebas Neue', sans-serif;
  font-size: 1.6rem;
  letter-spacing: 2px;
  color: var(--white);
}
.logo-icon { font-size: 1.4rem; }
.logo em { color: var(--accent); font-style: normal; }

.nav-links {
  display: flex;
  gap: 32px;
  align-items: center;
}
.nav-links a {
  font-size: 0.85rem;
  font-weight: 500;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: var(--muted);
  transition: color 0.2s;
  position: relative;
}
.nav-links a::after {
  content: '';
  position: absolute;
  bottom: -4px; left: 0;
  width: 0; height: 2px;
  background: var(--accent);
  transition: width 0.2s;
}
.nav-links a:hover, .nav-links a.router-link-active {
  color: var(--white);
}
.nav-links a:hover::after, .nav-links a.router-link-active::after { width: 100%; }

.nav-actions { display: flex; align-items: center; gap: 16px; }
.cart-btn {
  position: relative;
  font-size: 1.3rem;
  padding: 6px;
  transition: transform 0.2s;
}
.cart-btn:hover { transform: scale(1.1); }
.cart-badge {
  position: absolute;
  top: -4px; right: -6px;
  background: var(--accent);
  color: var(--black);
  font-size: 0.65rem;
  font-weight: 700;
  width: 18px; height: 18px;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
}

.burger {
  display: none;
  flex-direction: column;
  gap: 5px;
  padding: 6px;
}
.burger span {
  display: block;
  width: 22px; height: 2px;
  background: var(--white);
  border-radius: 2px;
  transition: all 0.3s;
}

@media (max-width: 768px) {
  .burger { display: flex; }
  .nav-links {
    position: absolute;
    top: 100%; left: 0; right: 0;
    background: rgba(10,10,10,0.98);
    flex-direction: column;
    padding: 24px;
    gap: 20px;
    display: none;
    border-bottom: 1px solid var(--border);
  }
  .nav-links.open { display: flex; }
}
</style>
