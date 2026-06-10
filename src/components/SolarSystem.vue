<template>
  <div class="solar-bg" aria-hidden="true">
    <div class="orbit orbit-1"><div class="planet p1">⭐</div></div>
    <div class="orbit orbit-2"><div class="planet p2">💫</div></div>
    <div class="orbit orbit-3"><div class="planet p3">✨</div></div>
    <div class="sticker s1">🤙</div>
    <div class="sticker s2">💎</div>
    <div class="sticker s3">🔥</div>
    <div class="sticker s4">🎯</div>
  </div>
</template>

<script>
export default { name: 'SolarSystem' }
</script>

<style scoped>
.solar-bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}
.orbit {
  position: absolute;
  border-radius: 50%;
  border: 1px dashed rgba(200,241,53,0.1);
  animation: spin linear infinite;
}
.orbit-1 { width: 300px; height: 300px; top: -100px; right: -100px; animation-duration: 20s; }
.orbit-2 { width: 200px; height: 200px; bottom: 50px; left: -60px; animation-duration: 15s; animation-direction: reverse; }
.orbit-3 { width: 150px; height: 150px; top: 40%; right: 10%; animation-duration: 25s; }

.planet {
  position: absolute;
  top: -10px; left: 50%;
  transform: translateX(-50%);
  font-size: 1.2rem;
}

.sticker {
  position: absolute;
  font-size: 2rem;
  opacity: 0.15;
  animation: float ease-in-out infinite;
}
.s1 { top: 20%; left: 5%; animation-duration: 6s; animation-delay: 0s; }
.s2 { top: 60%; right: 8%; animation-duration: 8s; animation-delay: 1s; }
.s3 { bottom: 20%; left: 15%; animation-duration: 7s; animation-delay: 2s; }
.s4 { top: 30%; right: 20%; animation-duration: 9s; animation-delay: 0.5s; }

@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(10deg); }
}
</style>
