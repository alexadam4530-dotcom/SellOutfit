<template>
  <div class="products-page">
    <div class="page-header">
      <h1>Shop <em>All Fits</em></h1>
      <p>{{ filteredProducts.length }} pieces available 🤙</p>
    </div>

    <div class="shop-layout">
      <!-- FILTER BAR -->
      <div class="filter-bar">
        <button
          v-for="cat in productStore.categories"
          :key="cat"
          class="filter-btn"
          :class="{ active: activeCategory === cat }"
          @click="activeCategory = cat"
        >{{ cat }}</button>
      </div>

      <!-- SORT -->
      <div class="sort-bar">
        <span class="count-label">{{ filteredProducts.length }} results</span>
        <select v-model="sortBy" class="sort-select">
          <option value="default">Sort: Featured</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="name">Name A–Z</option>
        </select>
      </div>

      <!-- GRID -->
      <div class="product-grid">
        <div
          class="product-card"
          v-for="product in sortedProducts"
          :key="product.id"
          @click="$router.push(`/products/${product.id}`)"
        >
          <div class="card-img-wrap">
            <img :src="product.image" :alt="product.name" loading="lazy" />
            <div class="card-badge">{{ product.badge }}</div>
            <div class="card-tag">{{ product.tag }}</div>
            <button class="quick-add" @click.stop="quickAdd(product)">
              + Quick Add
            </button>
          </div>
          <div class="card-info">
            <p class="card-cat">{{ product.category }}</p>
            <h3 class="card-name">{{ product.name }}</h3>
            <p class="card-desc">{{ product.description.slice(0, 70) }}...</p>
            <div class="card-bottom">
              <span class="card-price">${{ product.price }}</span>
              <div class="size-pills">
                <span v-for="s in product.sizes.slice(0,4)" :key="s" class="size-pill">{{ s }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useProductStore, useCartStore } from '../Store/Productstore.js'

export default {
  name: 'ProductView',
  setup() {
    const route = useRoute()
    const productStore = useProductStore()
    const cartStore = useCartStore()

    const activeCategory = ref(route.query.cat || 'All')
    const sortBy = ref('default')

    const filteredProducts = computed(() => {
      if (activeCategory.value === 'All') return productStore.products
      return productStore.products.filter(p => p.category === activeCategory.value)
    })

    const sortedProducts = computed(() => {
      const arr = [...filteredProducts.value]
      if (sortBy.value === 'price-asc') return arr.sort((a, b) => a.price - b.price)
      if (sortBy.value === 'price-desc') return arr.sort((a, b) => b.price - a.price)
      if (sortBy.value === 'name') return arr.sort((a, b) => a.name.localeCompare(b.name))
      return arr
    })

    const quickAdd = (product) => {
      cartStore.addToCart(product, product.sizes[2] || product.sizes[0], product.colors[0])
    }

    return { productStore, filteredProducts, sortedProducts, activeCategory, sortBy, quickAdd }
  }
}
</script>

<style scoped>
.products-page {
  max-width: 1280px;
  margin: 0 auto;
  padding: 120px 24px 80px;
}
.page-header {
  margin-bottom: 48px;
}
.page-header h1 {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  letter-spacing: 2px;
  margin-bottom: 8px;
}
.page-header h1 em { color: var(--accent); font-style: normal; }
.page-header p { color: var(--muted); font-size: 0.9rem; }

.filter-bar {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}
.filter-btn {
  padding: 8px 20px;
  border: 1px solid var(--border);
  border-radius: 30px;
  font-size: 0.8rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: var(--muted);
  background: transparent;
  cursor: pointer;
  transition: all 0.2s;
}
.filter-btn:hover, .filter-btn.active {
  background: var(--accent);
  color: var(--black);
  border-color: var(--accent);
  font-weight: 700;
}

.sort-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 32px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border);
}
.count-label { font-size: 0.85rem; color: var(--muted); }
.sort-select {
  background: var(--card-bg);
  border: 1px solid var(--border);
  color: var(--white);
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 0.8rem;
  font-family: 'Space Grotesk', sans-serif;
  cursor: pointer;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
}
.product-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.2s, border-color 0.2s;
}
.product-card:hover { transform: translateY(-4px); border-color: rgba(200,241,53,0.3); }
.card-img-wrap {
  position: relative;
  overflow: hidden;
  height: 320px;
}
.card-img-wrap img {
  width: 100%; height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}
.product-card:hover .card-img-wrap img { transform: scale(1.05); }
.card-badge {
  position: absolute; top: 12px; left: 12px;
  background: var(--accent); color: var(--black);
  font-size: 0.65rem; font-weight: 800; letter-spacing: 2px;
  padding: 4px 10px; border-radius: 6px;
}
.card-tag {
  position: absolute; top: 12px; right: 12px;
  background: rgba(10,10,10,0.8); border: 1px solid var(--border);
  font-size: 0.7rem; padding: 4px 10px; border-radius: 6px;
  backdrop-filter: blur(4px);
}
.quick-add {
  position: absolute; bottom: -50px; left: 0; right: 0;
  background: var(--accent); color: var(--black);
  font-weight: 700; font-size: 0.8rem; letter-spacing: 1px;
  padding: 14px; text-align: center; text-transform: uppercase;
  transition: bottom 0.3s ease;
}
.product-card:hover .quick-add { bottom: 0; }

.card-info { padding: 16px; }
.card-cat { font-size: 0.7rem; color: var(--muted); text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 4px; }
.card-name { font-weight: 600; font-size: 0.95rem; margin-bottom: 6px; }
.card-desc { font-size: 0.75rem; color: var(--muted); line-height: 1.5; margin-bottom: 12px; }
.card-bottom { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.card-price { font-family: 'Bebas Neue', sans-serif; font-size: 1.4rem; color: var(--accent); }
.size-pills { display: flex; gap: 4px; flex-wrap: wrap; }
.size-pill {
  font-size: 0.6rem; font-weight: 600; letter-spacing: 0.5px;
  border: 1px solid var(--border); border-radius: 4px; padding: 2px 5px;
  color: var(--muted);
}

@media (max-width: 600px) {
  .product-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
  .card-img-wrap { height: 220px; }
}
</style>
