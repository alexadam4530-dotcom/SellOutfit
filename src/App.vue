<template>
  <div id="app">
    <Navbar />
    <router-view />
    <CartModal v-if="cartStore.isCartOpen" />
  </div>
</template>

<script>
import Navbar from './components/Navbar.vue'
import CartModal from './components/CartModal.vue'
import { useCartStore } from './Store/Productstore.js'

export default {
  name: 'App',
  components: { Navbar, CartModal },
  setup() {
    const cartStore = useCartStore()
    return { cartStore }
  }
}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Bebas+Neue&family=Inter:wght@300;400;500&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --black: #0a0a0a;
  --white: #f5f4f0;
  --cream: #e8e4d9;
  --accent: #c8f135;
  --muted: #6b6b6b;
  --card-bg: #141414;
  --border: #1f1f1f;
}

body {
  background: var(--black);
  color: var(--white);
  font-family: 'Space Grotesk', sans-serif;
  min-height: 100vh;
  overflow-x: hidden;
}

a { text-decoration: none; color: inherit; }
button { cursor: pointer; border: none; background: none; }
img { display: block; max-width: 100%; }

::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: var(--black); }
::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 2px; }
</style>
