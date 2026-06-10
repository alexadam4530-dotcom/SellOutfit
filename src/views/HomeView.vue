<template>
  <div class="home">
    <!-- HERO -->
    <section class="hero">
      <SolarSystem />
      <div class="hero-inner">
        <div class="hero-badge">
          <span>🧿 SS26 Collection</span>
        </div>
        <h1 class="hero-title">
          DRESSED<br>
          <em>DIFFERENT</em><br>
          <span class="title-sub">Stay Sharp.</span>
        </h1>
        <p class="hero-desc">
          Curated fits for the guy who moves different.<br>
          Gen Z edge meets gentleman code. 🤙
        </p>
        <div class="hero-cta">
          <router-link to="/products" class="btn-primary">Shop the Drop 🔥</router-link>
          <router-link to="/about" class="btn-ghost">Our Story →</router-link>
        </div>
        <div class="hero-stats">
          <div class="stat"><strong>500+</strong><span>Fits Delivered</span></div>
          <div class="stat-div"></div>
          <div class="stat"><strong>98%</strong><span>Happy Customers</span></div>
          <div class="stat-div"></div>
          <div class="stat"><strong>100%</strong><span>Real Quality</span></div>
        </div>
      </div>
      <div class="hero-visual">
        <div class="img-stack">
          <img src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=500&q=80" alt="Style 1" class="img-main" />
          <img src="https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=300&q=80" alt="Style 2" class="img-float" />
          <div class="sticker-card s-drip">💧 DRIP<br>CERTIFIED</div>
          <div class="sticker-card s-fit">✅ FIT<br>CHECK</div>
        </div>
      </div>
    </section>

    <!-- MARQUEE -->
    <div class="marquee-wrap">
      <div class="marquee-track">
        <span v-for="i in 8" :key="i">
          GENZ GENT &nbsp;✦&nbsp; STAY SHARP &nbsp;✦&nbsp; NEW DROP &nbsp;✦&nbsp; DRIP CERTIFIED &nbsp;✦&nbsp;
        </span>
      </div>
    </div>

    <!-- FEATURED PRODUCTS -->
    <section class="featured">
      <div class="section-header">
        <div class="eyebrow">🔥 Hot Right Now</div>
        <h2 class="section-title">Featured Drops</h2>
        <router-link to="/products" class="see-all">See All →</router-link>
      </div>
      <div class="product-grid">
        <div class="product-card" v-for="product in featuredProducts" :key="product.id" @click="goToProduct(product.id)">
          <div class="card-img-wrap">
            <img :src="product.image" :alt="product.name" loading="lazy" />
            <div class="card-badge">{{ product.badge }}</div>
            <div class="card-tag">{{ product.tag }}</div>
            <button class="quick-add" @click.stop="quickAdd(product)">+ Add to Bag</button>
          </div>
          <div class="card-info">
            <p class="card-cat">{{ product.category }}</p>
            <h3 class="card-name">{{ product.name }}</h3>
            <div class="card-bottom">
              <span class="card-price">${{ product.price }}</span>
              <div class="color-dots">
                <span v-for="(c, i) in product.colors.slice(0,3)" :key="i" class="dot" :style="{background: c}"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- STICKER VIBE SECTION -->
    <section class="vibe-section">
      <div class="vibe-inner">
        <div class="vibe-text">
          <div class="eyebrow">💡 The Vibe</div>
          <h2>Built for the<br><em>Gen Z Gentleman</em></h2>
          <p>You don't follow trends. You set them. Our pieces are made for guys who know exactly who they are and dress like it. No cap.</p>
          <router-link to="/products" class="btn-primary">Explore Collection</router-link>
        </div>
        <div class="vibe-stickers">
          <div class="sticker-big">🤙</div>
          <div class="sticker-card v1">💎 PREMIUM<br>FABRIC</div>
          <div class="sticker-card v2">🌿 ECO<br>FRIENDLY</div>
          <div class="sticker-card v3">🚀 FREE<br>SHIPPING</div>
          <div class="sticker-card v4">🔄 EASY<br>RETURNS</div>
        </div>
      </div>
    </section>

    <!-- CATEGORIES -->
    <section class="categories">
      <div class="section-header">
        <div class="eyebrow">📂 Browse By</div>
        <h2 class="section-title">Shop Categories</h2>
      </div>
      <div class="cat-grid">
        <router-link to="/products?cat=T-Shirts" class="cat-card">
          <span class="cat-icon">👕</span>
          <span>T-Shirts</span>
        </router-link>
        <router-link to="/products?cat=Hoodies" class="cat-card">
          <span class="cat-icon">🧥</span>
          <span>Hoodies</span>
        </router-link>
        <router-link to="/products?cat=Bottoms" class="cat-card">
          <span class="cat-icon">👖</span>
          <span>Bottoms</span>
        </router-link>
        <router-link to="/products?cat=Outerwear" class="cat-card">
          <span class="cat-icon">🧣</span>
          <span>Outerwear</span>
        </router-link>
      </div>
    </section>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore, useCartStore } from '../Store/Productstore.js'
import SolarSystem from '../components/SolarSystem.vue'

export default {
  name: 'HomeView',
  components: { SolarSystem },
  setup() {
    const router = useRouter()
    const productStore = useProductStore()
    const cartStore = useCartStore()

    const featuredProducts = computed(() => productStore.products.slice(0, 4))

    const goToProduct = (id) => router.push(`/products/${id}`)

    const quickAdd = (product) => {
      cartStore.addToCart(product, product.sizes[2] || product.sizes[0], product.colors[0])
    }

    return { featuredProducts, goToProduct, quickAdd }
  }
}
</script>

<style scoped>
.home { padding-top: 72px; }

/* HERO */
.hero {
  position: relative;
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  max-width: 1280px;
  margin: 0 auto;
  padding: 60px 24px;
  gap: 60px;
  overflow: hidden;
}
.hero-inner { z-index: 1; }
.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(200,241,53,0.1);
  border: 1px solid rgba(200,241,53,0.3);
  padding: 6px 16px;
  border-radius: 30px;
  font-size: 0.8rem;
  letter-spacing: 1px;
  margin-bottom: 24px;
  color: var(--accent);
}
.hero-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(4rem, 8vw, 7rem);
  line-height: 0.9;
  letter-spacing: 2px;
  margin-bottom: 24px;
}
.hero-title em {
  font-style: normal;
  color: var(--accent);
  -webkit-text-stroke: 1px var(--accent);
}
.title-sub {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(1rem, 2vw, 1.4rem);
  font-weight: 300;
  color: var(--muted);
  letter-spacing: 4px;
  display: block;
  margin-top: 8px;
}
.hero-desc {
  color: var(--muted);
  line-height: 1.7;
  font-size: 1rem;
  margin-bottom: 32px;
}
.hero-cta { display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 48px; }
.btn-primary {
  display: inline-block;
  padding: 14px 28px;
  background: var(--accent);
  color: var(--black);
  border-radius: 10px;
  font-weight: 700;
  font-size: 0.9rem;
  letter-spacing: 0.5px;
  transition: all 0.2s;
}
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(200,241,53,0.3); }
.btn-ghost {
  display: inline-block;
  padding: 14px 28px;
  border: 1px solid var(--border);
  color: var(--white);
  border-radius: 10px;
  font-weight: 500;
  font-size: 0.9rem;
  transition: all 0.2s;
}
.btn-ghost:hover { border-color: var(--white); }

.hero-stats { display: flex; align-items: center; gap: 24px; }
.stat { display: flex; flex-direction: column; }
.stat strong { font-family: 'Bebas Neue', sans-serif; font-size: 1.8rem; color: var(--accent); letter-spacing: 1px; }
.stat span { font-size: 0.7rem; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; }
.stat-div { width: 1px; height: 36px; background: var(--border); }

/* HERO VISUAL */
.hero-visual { position: relative; display: flex; justify-content: center; }
.img-stack { position: relative; width: 100%; max-width: 400px; }
.img-main {
  width: 100%;
  height: 520px;
  object-fit: cover;
  border-radius: 20px;
  border: 1px solid var(--border);
}
.img-float {
  position: absolute;
  bottom: -30px; left: -40px;
  width: 160px; height: 200px;
  object-fit: cover;
  border-radius: 16px;
  border: 2px solid var(--border);
  box-shadow: 0 16px 40px rgba(0,0,0,0.5);
}
.sticker-card {
  position: absolute;
  background: var(--accent);
  color: var(--black);
  font-weight: 700;
  font-size: 0.7rem;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  padding: 10px 14px;
  border-radius: 12px;
  line-height: 1.4;
  box-shadow: 0 8px 20px rgba(200,241,53,0.3);
}
.s-drip { top: 30px; right: -20px; transform: rotate(3deg); }
.s-fit { bottom: 60px; right: -30px; transform: rotate(-2deg); }

/* MARQUEE */
.marquee-wrap {
  overflow: hidden;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  padding: 16px 0;
  background: rgba(200,241,53,0.03);
}
.marquee-track {
  display: flex;
  white-space: nowrap;
  animation: marquee 20s linear infinite;
  font-family: 'Bebas Neue', sans-serif;
  font-size: 1.1rem;
  letter-spacing: 2px;
  color: var(--muted);
  gap: 0;
}
@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }

/* FEATURED */
.featured, .categories {
  max-width: 1280px;
  margin: 0 auto;
  padding: 80px 24px;
}
.section-header {
  display: flex;
  align-items: flex-end;
  gap: 16px;
  margin-bottom: 40px;
  flex-wrap: wrap;
}
.eyebrow {
  font-size: 0.75rem;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--accent);
  width: 100%;
}
.section-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(2rem, 4vw, 3.2rem);
  letter-spacing: 2px;
  flex: 1;
}
.see-all {
  font-size: 0.85rem;
  color: var(--muted);
  letter-spacing: 1px;
  transition: color 0.2s;
  margin-bottom: 8px;
}
.see-all:hover { color: var(--accent); }

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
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
  height: 300px;
}
.card-img-wrap img {
  width: 100%; height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}
.product-card:hover .card-img-wrap img { transform: scale(1.05); }
.card-badge {
  position: absolute;
  top: 12px; left: 12px;
  background: var(--accent);
  color: var(--black);
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 2px;
  padding: 4px 10px;
  border-radius: 6px;
}
.card-tag {
  position: absolute;
  top: 12px; right: 12px;
  background: rgba(10,10,10,0.8);
  border: 1px solid var(--border);
  font-size: 0.7rem;
  padding: 4px 10px;
  border-radius: 6px;
  backdrop-filter: blur(4px);
}
.quick-add {
  position: absolute;
  bottom: -50px; left: 0; right: 0;
  background: var(--accent);
  color: var(--black);
  font-weight: 700;
  font-size: 0.8rem;
  letter-spacing: 1px;
  padding: 14px;
  text-align: center;
  text-transform: uppercase;
  transition: bottom 0.3s ease;
}
.product-card:hover .quick-add { bottom: 0; }

.card-info { padding: 16px; }
.card-cat {
  font-size: 0.7rem;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 1.5px;
  margin-bottom: 6px;
}
.card-name { font-weight: 600; font-size: 0.95rem; margin-bottom: 12px; line-height: 1.3; }
.card-bottom { display: flex; align-items: center; justify-content: space-between; }
.card-price {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 1.4rem;
  color: var(--accent);
  letter-spacing: 1px;
}
.color-dots { display: flex; gap: 6px; }
.dot { width: 12px; height: 12px; border-radius: 50%; border: 1px solid rgba(255,255,255,0.2); }

/* VIBE */
.vibe-section {
  background: var(--card-bg);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  padding: 80px 24px;
}
.vibe-inner {
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}
.vibe-text { display: flex; flex-direction: column; gap: 16px; }
.vibe-text h2 {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(2.5rem, 5vw, 4rem);
  line-height: 0.95;
  letter-spacing: 2px;
}
.vibe-text em { color: var(--accent); font-style: normal; }
.vibe-text p { color: var(--muted); line-height: 1.7; max-width: 400px; }

.vibe-stickers {
  position: relative;
  height: 320px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.sticker-big {
  font-size: 8rem;
  opacity: 0.08;
  position: absolute;
}
.vibe-stickers .sticker-card {
  position: absolute;
  font-size: 0.65rem;
  letter-spacing: 1.5px;
}
.v1 { top: 10%; left: 5%; transform: rotate(-5deg); }
.v2 { top: 10%; right: 5%; transform: rotate(4deg); }
.v3 { bottom: 10%; left: 10%; transform: rotate(3deg); }
.v4 { bottom: 10%; right: 10%; transform: rotate(-3deg); }

/* CATEGORIES */
.cat-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}
.cat-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 32px 20px;
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 16px;
  transition: all 0.2s;
  font-size: 0.85rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  font-weight: 500;
}
.cat-card:hover {
  border-color: rgba(200,241,53,0.4);
  background: rgba(200,241,53,0.05);
  transform: translateY(-2px);
}
.cat-icon { font-size: 2.2rem; }

/* RESPONSIVE */
@media (max-width: 900px) {
  .hero { grid-template-columns: 1fr; text-align: center; }
  .hero-visual { display: none; }
  .hero-cta { justify-content: center; }
  .hero-stats { justify-content: center; }
  .vibe-inner { grid-template-columns: 1fr; }
  .vibe-stickers { height: 200px; }
  .cat-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 480px) {
  .cat-grid { grid-template-columns: repeat(2, 1fr); }
  .product-grid { grid-template-columns: 1fr; }
}
</style>
