// server/api.js — Express API server (optional backend)
// Run with: node src/server/api.js

const express = require('express')
const cors = require('cors')
const app = express()
const PORT = 3001

app.use(cors())
app.use(express.json())

// Mock products data
const products = [
  { id: 1, name: 'Oversized Drop Shoulder Tee', price: 28.99, category: 'T-Shirts', badge: 'HOT' },
  { id: 2, name: 'Cargo Wide Leg Pants', price: 54.99, category: 'Bottoms', badge: 'NEW' },
  { id: 3, name: 'Varsity Coach Jacket', price: 89.99, category: 'Outerwear', badge: 'LTD' },
  { id: 4, name: 'Essential Hoodie', price: 64.99, category: 'Hoodies', badge: 'FAV' },
  { id: 5, name: 'Linen Shirt Relaxed Fit', price: 42.99, category: 'Shirts', badge: 'CHILL' },
  { id: 6, name: 'Graphic Crewneck Sweat', price: 58.99, category: 'Sweatshirts', badge: 'ART' },
]

// Routes
app.get('/api/products', (req, res) => {
  const { category, sort } = req.query
  let result = [...products]
  if (category && category !== 'All') {
    result = result.filter(p => p.category === category)
  }
  if (sort === 'price-asc') result.sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') result.sort((a, b) => b.price - a.price)
  res.json({ success: true, data: result, total: result.length })
})

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id))
  if (!product) return res.status(404).json({ success: false, message: 'Product not found' })
  res.json({ success: true, data: product })
})

app.post('/api/cart/checkout', (req, res) => {
  const { items, total } = req.body
  if (!items || items.length === 0) {
    return res.status(400).json({ success: false, message: 'Cart is empty' })
  }
  // Simulate order processing
  const orderId = `GG-${Date.now()}`
  res.json({
    success: true,
    message: 'Order placed successfully! 🔥',
    orderId,
    total,
    estimatedDelivery: '3-5 business days',
  })
})

app.listen(PORT, () => {
  console.log(`🚀 GenZ Gent API running on http://localhost:${PORT}`)
})

module.exports = app
