<template>
  <div class="about-page">
    <section class="about-hero">
      <div class="eyebrow">👔 Our Story</div>
      <h1>Born on the <em>Streets.</em><br>Raised on <em>Standards.</em></h1>
      <p class="hero-sub">
        GenZ Gent started with one idea: why can't you look polished AND have drip at the same time?
        We said both. We built both. 🤙
      </p>
    </section>

    <section class="about-values">
      <div class="values-grid">
        <div class="value-card" v-for="v in values" :key="v.title">
          <span class="val-icon">{{ v.icon }}</span>
          <h3>{{ v.title }}</h3>
          <p>{{ v.desc }}</p>
        </div>
      </div>
    </section>

    <section class="about-mission">
      <div class="mission-inner">
        <div class="mission-text">
          <div class="eyebrow">🎯 Mission</div>
          <h2>We Dress the<br><em>Gen Z Gentleman</em></h2>
          <p>
            Not the guy who follows the algorithm. The guy <em>who is</em> the algorithm.
            We create pieces that hit different because they're made for guys who move different.
          </p>
          <p>
            Every drop is designed with the same question: <strong>"Would a guy who actually has taste wear this?"</strong>
            If the answer's yes, it ships.
          </p>
        </div>
        <div class="mission-stats">
          <div class="m-stat" v-for="s in stats" :key="s.num">
            <strong>{{ s.num }}</strong>
            <span>{{ s.label }}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="about-stickers">
      <div class="sticker-cloud">
        <div class="sc-item" v-for="s in stickers" :key="s">{{ s }}</div>
      </div>
    </section>

    <section class="about-cta">
      <h2>Ready to Level Up?</h2>
      <p>Check the latest drop and find your next fit.</p>
      <router-link to="/products" class="cta-btn">Shop Now 🔥</router-link>
    </section>
  </div>
</template>

<script>
export default {
  name: 'AboutView',
  setup() {
    const values = [
      { icon: '💎', title: 'Premium Quality', desc: 'We source only the best fabrics. 280–400gsm cotton, Japanese linen, ripstop nylon. No fast fashion here.' },
      { icon: '🌿', title: 'Sustainable Drip', desc: 'Eco-friendly packaging, ethical manufacturing, and a commitment to reducing our footprint while increasing yours.' },
      { icon: '🤙', title: 'Community First', desc: 'Built by Gen Z, for Gen Z. We listen to our community first and ship what they actually want to wear.' },
      { icon: '🚀', title: 'Limited Drops', desc: 'No endless restocks. Each collection is limited, so when you find your fit, don\'t sleep on it.' },
    ]
    const stats = [
      { num: '500+', label: 'Happy Customers' },
      { num: '30+', label: 'Unique Pieces' },
      { num: '12', label: 'Countries Shipped' },
      { num: '98%', label: 'Satisfaction Rate' },
    ]
    const stickers = [
      '🔥 DRIP CERTIFIED', '💎 PREMIUM ONLY', '🤙 GENZ APPROVED',
      '🌿 ECO FRIENDLY', '🚀 FREE SHIPPING', '💯 NO CAP QUALITY',
      '✨ LIMITED DROPS', '🎯 BUILT DIFFERENT',
    ]
    return { values, stats, stickers }
  }
}
</script>

<style scoped>
.about-page { padding-top: 80px; }

.about-hero {
  max-width: 800px;
  margin: 0 auto;
  padding: 80px 24px;
  text-align: center;
}
.eyebrow {
  font-size: 0.75rem; letter-spacing: 2px; text-transform: uppercase;
  color: var(--accent); margin-bottom: 16px;
}
.about-hero h1 {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(3rem, 6vw, 5.5rem);
  line-height: 0.95;
  letter-spacing: 2px;
  margin-bottom: 24px;
}
.about-hero h1 em { color: var(--accent); font-style: normal; }
.hero-sub { color: var(--muted); line-height: 1.7; font-size: 1rem; max-width: 500px; margin: 0 auto; }

.about-values {
  max-width: 1280px;
  margin: 0 auto;
  padding: 60px 24px;
}
.values-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 20px;
}
.value-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 28px;
  transition: border-color 0.2s;
}
.value-card:hover { border-color: rgba(200,241,53,0.3); }
.val-icon { font-size: 2rem; display: block; margin-bottom: 12px; }
.value-card h3 { font-weight: 700; margin-bottom: 8px; }
.value-card p { font-size: 0.85rem; color: var(--muted); line-height: 1.6; }

.about-mission {
  background: var(--card-bg);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  padding: 80px 24px;
}
.mission-inner {
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}
.mission-text { display: flex; flex-direction: column; gap: 16px; }
.mission-text h2 {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(2.5rem, 4vw, 3.5rem);
  line-height: 0.95;
  letter-spacing: 2px;
}
.mission-text h2 em { color: var(--accent); font-style: normal; }
.mission-text p { color: var(--muted); line-height: 1.7; font-size: 0.9rem; }
.mission-text strong { color: var(--white); }

.mission-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}
.m-stat {
  background: var(--black);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 24px;
  display: flex; flex-direction: column; gap: 4px;
}
.m-stat strong {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 2.5rem;
  color: var(--accent);
  letter-spacing: 1px;
}
.m-stat span { font-size: 0.75rem; color: var(--muted); text-transform: uppercase; letter-spacing: 1px; }

.about-stickers {
  padding: 60px 24px;
  max-width: 1280px;
  margin: 0 auto;
}
.sticker-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
}
.sc-item {
  padding: 10px 20px;
  background: rgba(200,241,53,0.08);
  border: 1px solid rgba(200,241,53,0.2);
  border-radius: 8px;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: var(--accent);
  transition: all 0.2s;
}
.sc-item:hover {
  background: var(--accent);
  color: var(--black);
}

.about-cta {
  text-align: center;
  padding: 80px 24px;
  background: radial-gradient(ellipse at center, rgba(200,241,53,0.08) 0%, transparent 70%);
}
.about-cta h2 {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(2.5rem, 5vw, 4rem);
  letter-spacing: 2px;
  margin-bottom: 12px;
}
.about-cta p { color: var(--muted); margin-bottom: 28px; }
.cta-btn {
  display: inline-block;
  padding: 16px 40px;
  background: var(--accent);
  color: var(--black);
  border-radius: 12px;
  font-weight: 700;
  font-size: 1rem;
  letter-spacing: 0.5px;
  transition: all 0.2s;
}
.cta-btn:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(200,241,53,0.3); }

@media (max-width: 768px) {
  .mission-inner { grid-template-columns: 1fr; }
}
</style>
