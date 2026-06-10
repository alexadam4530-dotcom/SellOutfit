<template>
  <div class="detail-page" v-if="product">
    <div class="breadcrumb">
      <router-link to="/">Home</router-link>
      <span>›</span>
      <router-link to="/products">Shop</router-link>
      <span>›</span>
      <span>{{ product.name }}</span>
    </div>

    <div class="detail-layout">
      <!-- IMAGES -->
      <div class="images-col">
        <div class="main-img-wrap">
          <img :src="activeImg" :alt="product.name" class="main-img" />
          <div class="badge-overlay">{{ product.badge }}</div>
        </div>
        <div class="thumb-row">
          <img
            v-for="(img, i) in product.images"
            :key="i"
            :src="img"
            :alt="`View ${i+1}`"
            class="thumb"
            :class="{ active: activeImg === img }"
            @click="activeImg = img"
          />
        </div>
      </div>

      <!-- INFO -->
      <div class="info-col">
        <div class="info-badge">{{ product.tag }}</div>
        <p class="info-cat">{{ product.category }}</p>
        <h1 class="info-name">{{ product.name }}</h1>
        <p class="info-price">${{ product.price }}</p>

        <p class="info-desc">{{ product.description }}</p>

        <!-- COLOR -->
        <div class="option-group">
          <label>Color</label>
          <div class="color-row">
            <button
              v-for="(c, i) in product.colors"
              :key="i"
              class="color-swatch"
              :class="{ active: selectedColor === c }"
              :style="{ background: c }"
              @click="selectedColor = c"
            ></button>
          </div>
        </div>

        <!-- SIZE -->
        <div class="option-group">
          <label>Size <span class="size-guide">Size Guide ↗</span></label>
          <div class="size-row">
            <button
              v-for="size in product.sizes"
              :key="size"
              class="size-btn"
              :class="{ active: selectedSize === size }"
              @click="selectedSize = size"
            >{{ size }}</button>
          </div>
        </div>

        <!-- QTY -->
        <div class="option-group">
          <label>Quantity</label>
          <div class="qty-ctrl">
            <button @click="qty = Math.max(1, qty-1)">−</button>
            <span>{{ qty }}</span>
            <button @click="qty++">+</button>
          </div>
        </div>

        <!-- CTA -->
        <div class="cta-group">
          <button class="add-btn" @click="addToCart" :disabled="!selectedSize">
            {{ selectedSize ? 'Add to Bag 🛒' : 'Select a Size' }}
          </button>
          <button class="wishlist-btn">♡ Wishlist</button>
        </div>

        <!-- PERKS -->
        <div class="perks">
          <div class="perk"><span>🚀</span> Free shipping over $80</div>
          <div class="perk"><span>🔄</span> 30-day returns</div>
          <div class="perk"><span>🌿</span> Sustainably made</div>
          <div class="perk"><span>💎</span> Premium quality guaranteed</div>
        </div>

        <!-- STICKER -->
        <div class="detail-sticker">
          <div class="sticker-row">
            <span class="ds">🔥 DRIP CERTIFIED</span>
            <span class="ds">💯 NO CAP QUALITY</span>
            <span class="ds">🤙 GENZ APPROVED</span>
          </div>
        </div>
      </div>
    </div>

    <!-- RELATED -->
    <section class="related">
      <h2>You Might Also Vibe With</h2>
      <div class="related-grid">
        <div
          class="product-card"
          v-for="p in relatedProducts"
          :key="p.id"
          @click="$router.push(`/products/${p.id}`)"
        >
          <img :src="p.image" :alt="p.name" />
          <div class="rc-info">
            <p class="rc-name">{{ p.name }}</p>
            <p class="rc-price">${{ p.price }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>

  <div v-else class="not-found">
    <p>Product not found 😢</p>
    <router-link to="/products" class="btn-primary">← Back to Shop</router-link>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useProductStore, useCartStore } from '../Store/Productstore.js'

export default {
  name: 'ProductDetail',
  setup() {
    const route = useRoute()
    const productStore = useProductStore()
    const cartStore = useCartStore()

    const product = computed(() => productStore.getProductById(route.params.id))
    const activeImg = ref(product.value?.images[0] || '')
    const selectedColor = ref(product.value?.colors[0] || '')
    const selectedSize = ref('')
    const qty = ref(1)

    const relatedProducts = computed(() =>
      productStore.products.filter(p => p.id !== product.value?.id).slice(0, 4)
    )

    const addToCart = () => {
      if (!selectedSize.value) return
      for (let i = 0; i < qty.value; i++) {
        cartStore.addToCart(product.value, selectedSize.value, selectedColor.value)
      }
    }

    return { product, activeImg, selectedColor, selectedSize, qty, relatedProducts, addToCart }
  }
}
</script>

<style scoped>
.detail-page {
  max-width: 1280px;
  margin: 0 auto;
  padding: 100px 24px 80px;
}
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.75rem;
  color: var(--muted);
  margin-bottom: 40px;
}
.breadcrumb a:hover { color: var(--accent); }
.breadcrumb span:last-child { color: var(--white); }

.detail-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  margin-bottom: 80px;
}

/* IMAGES */
.main-img-wrap {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  aspect-ratio: 4/5;
}
.main-img { width: 100%; height: 100%; object-fit: cover; }
.badge-overlay {
  position: absolute; top: 16px; left: 16px;
  background: var(--accent); color: var(--black);
  font-weight: 800; font-size: 0.75rem; letter-spacing: 2px;
  padding: 6px 14px; border-radius: 8px;
}
.thumb-row {
  display: flex; gap: 10px; margin-top: 12px;
}
.thumb {
  width: 80px; height: 90px;
  object-fit: cover;
  border-radius: 10px;
  border: 2px solid transparent;
  cursor: pointer;
  transition: border-color 0.2s;
}
.thumb.active { border-color: var(--accent); }

/* INFO */
.info-col { display: flex; flex-direction: column; gap: 16px; }
.info-badge {
  display: inline-block;
  background: rgba(200,241,53,0.1);
  border: 1px solid rgba(200,241,53,0.3);
  color: var(--accent);
  font-size: 0.75rem;
  letter-spacing: 1px;
  padding: 4px 12px;
  border-radius: 20px;
  width: fit-content;
}
.info-cat { font-size: 0.75rem; color: var(--muted); text-transform: uppercase; letter-spacing: 1.5px; }
.info-name {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(2rem, 3vw, 2.8rem);
  letter-spacing: 1px;
  line-height: 1;
}
.info-price {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 2rem;
  color: var(--accent);
  letter-spacing: 2px;
}
.info-desc { color: var(--muted); line-height: 1.7; font-size: 0.9rem; }

.option-group { display: flex; flex-direction: column; gap: 10px; }
.option-group label {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: var(--muted);
  display: flex;
  align-items: center;
  gap: 12px;
}
.size-guide { color: var(--accent); font-weight: 500; cursor: pointer; }

.color-row { display: flex; gap: 10px; }
.color-swatch {
  width: 28px; height: 28px;
  border-radius: 50%;
  border: 2px solid transparent;
  cursor: pointer;
  transition: transform 0.2s, border-color 0.2s;
  outline-offset: 3px;
}
.color-swatch.active { border-color: var(--accent); transform: scale(1.15); }

.size-row { display: flex; gap: 8px; flex-wrap: wrap; }
.size-btn {
  padding: 10px 16px;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 1px;
  color: var(--muted);
  cursor: pointer;
  transition: all 0.2s;
  background: transparent;
  font-family: 'Space Grotesk', sans-serif;
}
.size-btn:hover { border-color: var(--white); color: var(--white); }
.size-btn.active { background: var(--accent); border-color: var(--accent); color: var(--black); }

.qty-ctrl {
  display: inline-flex;
  align-items: center;
  gap: 16px;
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 8px 16px;
}
.qty-ctrl button { color: var(--white); font-size: 1.2rem; transition: color 0.2s; }
.qty-ctrl button:hover { color: var(--accent); }
.qty-ctrl span { font-weight: 700; font-size: 1rem; min-width: 24px; text-align: center; }

.cta-group { display: flex; gap: 12px; }
.add-btn {
  flex: 1;
  padding: 16px;
  background: var(--accent);
  color: var(--black);
  border-radius: 12px;
  font-weight: 700;
  font-size: 0.95rem;
  letter-spacing: 0.5px;
  transition: all 0.2s;
  cursor: pointer;
}
.add-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(200,241,53,0.3); }
.add-btn:disabled { opacity: 0.5; cursor: not-allowed; }
.wishlist-btn {
  padding: 16px 20px;
  border: 1px solid var(--border);
  border-radius: 12px;
  color: var(--white);
  font-size: 1rem;
  transition: all 0.2s;
}
.wishlist-btn:hover { border-color: var(--accent); color: var(--accent); }

.perks {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  padding: 20px;
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 12px;
}
.perk {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.78rem;
  color: var(--muted);
}

.detail-sticker { overflow: hidden; }
.sticker-row {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.ds {
  padding: 6px 14px;
  background: rgba(200,241,53,0.08);
  border: 1px solid rgba(200,241,53,0.2);
  border-radius: 6px;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: var(--accent);
}

/* RELATED */
.related h2 {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 2rem;
  letter-spacing: 2px;
  margin-bottom: 24px;
}
.related-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}
.product-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.2s, border-color 0.2s;
}
.product-card:hover { transform: translateY(-3px); border-color: rgba(200,241,53,0.3); }
.product-card img { width: 100%; height: 200px; object-fit: cover; }
.rc-info { padding: 12px; }
.rc-name { font-size: 0.85rem; font-weight: 600; margin-bottom: 4px; }
.rc-price { font-family: 'Bebas Neue', sans-serif; font-size: 1.2rem; color: var(--accent); }

.not-found {
  min-height: 60vh;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  gap: 16px; text-align: center;
  font-size: 1.2rem; color: var(--muted);
}

@media (max-width: 900px) {
  .detail-layout { grid-template-columns: 1fr; }
  .related-grid { grid-template-columns: repeat(2, 1fr); }
}
</style>
