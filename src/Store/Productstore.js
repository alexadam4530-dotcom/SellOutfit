import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useProductStore = defineStore('products', () => {
  const products = ref([
    {
      id: 1,
      name: 'Oversized Drop Shoulder Tee',
      price: 28.99,
      category: 'T-Shirts',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80',
        'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80',
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      colors: ['#0a0a0a', '#f5f4f0', '#c8f135'],
      tag: '🔥 Bestseller',
      description: 'Ultra-soft 280gsm cotton. Dropped shoulders, boxy silhouette. The perfect blank canvas for your fits.',
      badge: 'HOT',
    },
    {
      id: 2,
      name: 'Cargo Wide Leg Pants',
      price: 54.99,
      category: 'Bottoms',
      image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80',
        'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80',
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['#3d3225', '#0a0a0a', '#4a4a4a'],
      tag: '✨ New Drop',
      description: '6-pocket cargo pants with wide leg cut. Ripstop fabric. Built for the streets, not a desk job.',
      badge: 'NEW',
    },
    {
      id: 3,
      name: 'Varsity Coach Jacket',
      price: 89.99,
      category: 'Outerwear',
      image: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=600&q=80',
        'https://images.unsplash.com/photo-1544923246-77307dd654cb?w=600&q=80',
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: ['#1a1a2e', '#0a0a0a', '#8b0000'],
      tag: '⚡ Limited',
      description: 'Satin-lined coach jacket with embroidered back patch. Collegiate energy, street execution.',
      badge: 'LTD',
    },
    {
      id: 4,
      name: 'Essential Hoodie',
      price: 64.99,
      category: 'Hoodies',
      image: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80',
        'https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?w=600&q=80',
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      colors: ['#c8f135', '#0a0a0a', '#f5f4f0', '#4a4a4a'],
      tag: '💚 Fan Fave',
      description: '400gsm French terry. Kangaroo pocket, ribbed cuffs. Heavy enough to mean business.',
      badge: 'FAV',
    },
    {
      id: 5,
      name: 'Linen Shirt Relaxed Fit',
      price: 42.99,
      category: 'Shirts',
      image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80',
        'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=80',
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['#e8e4d9', '#0a0a0a', '#8b6914'],
      tag: '🌿 Clean Boy',
      description: 'Breathable linen, half-button placket. When you\'re the guy who reads books and looks good doing it.',
      badge: 'CHILL',
    },
    {
      id: 6,
      name: 'Graphic Crewneck Sweat',
      price: 58.99,
      category: 'Sweatshirts',
      image: 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&q=80',
      images: [
        'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&q=80',
        'https://images.unsplash.com/photo-1611731318607-c29ee4f3f9c1?w=600&q=80',
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['#0a0a0a', '#1a1a2e', '#8b0000'],
      tag: '🎨 Art Drop',
      description: 'Screen-printed artwork on 320gsm fleece. Each piece is a statement, not just a sweatshirt.',
      badge: 'ART',
    },
  ])

  const categories = computed(() => ['All', ...new Set(products.value.map(p => p.category))])

  const getProductById = (id) => products.value.find(p => p.id === parseInt(id))

  return { products, categories, getProductById }
})

export const useCartStore = defineStore('cart', () => {
  const items = ref([])
  const isCartOpen = ref(false)

  const totalItems = computed(() => items.value.reduce((sum, i) => sum + i.qty, 0))
  const totalPrice = computed(() => items.value.reduce((sum, i) => sum + i.price * i.qty, 0))

  function addToCart(product, size, color) {
    const key = `${product.id}-${size}-${color}`
    const existing = items.value.find(i => i.key === key)
    if (existing) {
      existing.qty++
    } else {
      items.value.push({ ...product, size, color, qty: 1, key })
    }
    isCartOpen.value = true
  }

  function removeItem(key) {
    items.value = items.value.filter(i => i.key !== key)
  }

  function updateQty(key, delta) {
    const item = items.value.find(i => i.key === key)
    if (item) {
      item.qty = Math.max(1, item.qty + delta)
    }
  }

  function clearCart() { items.value = [] }
  function toggleCart() { isCartOpen.value = !isCartOpen.value }
  function closeCart() { isCartOpen.value = false }

  return { items, isCartOpen, totalItems, totalPrice, addToCart, removeItem, updateQty, clearCart, toggleCart, closeCart }
})
