import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import { initDb, getDb, saveDb } from './db.js'

const app = express()
const PORT = process.env.PORT || 4000

app.use(express.json())

// Initialize database
await initDb()

app.get('/api/categories', (req, res) => {
  const db = getDb()
  const rows = db.exec('SELECT id, name, description, icon FROM categories ORDER BY id')
  res.json(rows[0]?.values.map(row => ({
    id: row[0],
    name: row[1],
    description: row[2],
    icon: row[3]
  })) || [])
})

app.get('/api/features', (req, res) => {
  const db = getDb()
  const rows = db.exec('SELECT id, icon, title, description FROM features ORDER BY id')
  res.json(rows[0]?.values.map(row => ({
    id: row[0],
    icon: row[1],
    title: row[2],
    description: row[3]
  })) || [])
})

app.get('/api/products', (req, res) => {
  const { category, q, page = 1, limit = 12, sort = 'name' } = req.query
  const db = getDb()
  
  let sql = 'SELECT * FROM products'
  const params = []
  
  if (category) {
    sql += ' WHERE LOWER(REPLACE(category, " ", "-")) = ?'
    params.push(String(category).toLowerCase())
  }
  
  if (q) {
    const whereClause = category ? ' AND' : ' WHERE'
    sql += `${whereClause} (LOWER(name) LIKE ? OR LOWER(category) LIKE ? OR LOWER(subcategory) LIKE ? OR LOWER(brand) LIKE ?)`
    const searchTerm = `%${String(q).toLowerCase()}%`
    params.push(searchTerm, searchTerm, searchTerm, searchTerm)
  }
  
  // Add sorting
  const validSorts = {
    'name': 'name ASC',
    'price-low': 'price ASC',
    'price-high': 'price DESC',
    'rating': 'rating DESC',
    'newest': 'id DESC'
  }
  const sortClause = validSorts[sort] || validSorts['name']
  sql += ` ORDER BY ${sortClause}`
  
  // Get total count for pagination
  const countSql = sql.replace('SELECT *', 'SELECT COUNT(*) as total')
  const countResult = db.exec(countSql)
  const total = countResult[0]?.values[0][0] || 0
  
  // Add pagination
  const offset = (parseInt(page) - 1) * parseInt(limit)
  sql += ` LIMIT ${parseInt(limit)} OFFSET ${offset}`
  
  const result = db.exec(sql)
  const rows = result[0]?.values.map(row => {
    const product = {
      id: row[0],
      name: row[1],
      category_id: row[2],
      category: row[3],
      subcategory: row[4],
      price: row[5],
      originalPrice: row[6],
      discount: row[7],
      rating: row[8],
      reviews: row[9],
      brand: row[10],
      inStock: !!row[11],
      specs: row[12] ? JSON.parse(row[12]) : {}
    }
    return product
  }) || []
  
  const totalPages = Math.ceil(total / parseInt(limit))
  
  res.json({
    products: rows,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      totalPages,
      hasNext: parseInt(page) < totalPages,
      hasPrev: parseInt(page) > 1
    }
  })
})

app.get('/api/products/:id', (req, res) => {
  const id = Number(req.params.id)
  const db = getDb()
  const result = db.exec(`SELECT * FROM products WHERE id = ${id}`)
  
  if (!result[0] || result[0].values.length === 0) {
    return res.status(404).json({ error: 'Product not found' })
  }
  
  const row = result[0].values[0]
  const product = {
    id: row[0],
    name: row[1],
    category_id: row[2],
    category: row[3],
    subcategory: row[4],
    price: row[5],
    originalPrice: row[6],
    discount: row[7],
    rating: row[8],
    reviews: row[9],
    brand: row[10],
    inStock: !!row[11],
    specs: row[12] ? JSON.parse(row[12]) : {}
  }
  
  res.json(product)
})

// Generate unique order number
const generateOrderNumber = () => {
  const timestamp = Date.now().toString(36)
  const random = Math.random().toString(36).substr(2, 5)
  return `ORD-${timestamp}-${random}`.toUpperCase()
}

// Validate email format
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Validate required fields
const validateOrderData = (data) => {
  const errors = []
  
  if (!data.customer_name || data.customer_name.trim().length < 2) {
    errors.push('Customer name is required and must be at least 2 characters')
  }
  
  if (!data.customer_email || !isValidEmail(data.customer_email)) {
    errors.push('Valid email address is required')
  }
  
  if (!data.shipping_address || data.shipping_address.trim().length < 10) {
    errors.push('Shipping address is required and must be at least 10 characters')
  }
  
  if (!data.items || !Array.isArray(data.items) || data.items.length === 0) {
    errors.push('At least one item is required')
  }
  
  if (!data.total || data.total <= 0) {
    errors.push('Valid total amount is required')
  }
  
  return errors
}

app.post('/api/orders', (req, res) => {
  try {
    const orderData = req.body
    
    // Validate input
    const validationErrors = validateOrderData(orderData)
    if (validationErrors.length > 0) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        details: validationErrors 
      })
    }
    
    const db = getDb()
    const orderNumber = generateOrderNumber()
    
    // Calculate tax and shipping
    const subtotal = orderData.total
    const tax = Math.round(subtotal * 0.08 * 100) / 100 // 8% tax
    const shipping = subtotal >= 99 ? 0 : 9.99 // Free shipping over $99
    const total = subtotal + tax + shipping
    
    // Insert order
    const sql = `INSERT INTO orders (
      order_number, customer_name, customer_email, customer_phone,
      shipping_address, billing_address, items_json, subtotal, tax, shipping, total,
      payment_method, payment_status
    ) VALUES (
      '${orderNumber}',
      '${orderData.customer_name.trim().replace(/'/g, "''")}',
      '${orderData.customer_email.trim().toLowerCase().replace(/'/g, "''")}',
      ${orderData.customer_phone?.trim() ? `'${orderData.customer_phone.trim().replace(/'/g, "''")}'` : 'NULL'},
      '${orderData.shipping_address.trim().replace(/'/g, "''")}',
      '${(orderData.billing_address?.trim() || orderData.shipping_address.trim()).replace(/'/g, "''")}',
      '${JSON.stringify(orderData.items).replace(/'/g, "''")}',
      ${subtotal},
      ${tax},
      ${shipping},
      ${total},
      '${orderData.payment_method || 'credit_card'}',
      'pending'
    )`
    
    db.exec(sql)
    
    saveDb()
    
    res.status(201).json({
      success: true,
      order: {
        id: 1, // sql.js doesn't return lastInsertRowid easily
        order_number: orderNumber,
        total: total,
        tax: tax,
        shipping: shipping,
        status: 'pending'
      }
    })
    
  } catch (error) {
    console.error('Order creation error:', error)
    res.status(500).json({ 
      error: 'Failed to create order',
      message: 'Please try again or contact support'
    })
  }
})

app.get('/api/orders/:orderNumber', (req, res) => {
  try {
    const { orderNumber } = req.params
    const db = getDb()
    const result = db.exec(`SELECT * FROM orders WHERE order_number = '${orderNumber.replace(/'/g, "''")}'`)
    
    if (!result[0] || result[0].values.length === 0) {
      return res.status(404).json({ error: 'Order not found' })
    }
    
    const row = result[0].values[0]
    const order = {
      id: row[0],
      order_number: row[1],
      customer_name: row[2],
      customer_email: row[3],
      customer_phone: row[4],
      shipping_address: row[5],
      billing_address: row[6],
      items: JSON.parse(row[7]),
      subtotal: row[8],
      tax: row[9],
      shipping: row[10],
      total: row[11],
      status: row[12],
      payment_method: row[13],
      payment_status: row[14],
      created_at: new Date(row[15]).toISOString(),
      updated_at: new Date(row[16]).toISOString()
    }
    
    res.json(order)
    
  } catch (error) {
    console.error('Order retrieval error:', error)
    res.status(500).json({ 
      error: 'Failed to retrieve order',
      message: 'Please try again or contact support'
    })
  }
})

// In production, serve built frontend
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const distDir = path.resolve(__dirname, '../dist')

app.use(express.static(distDir))
app.get('*', (req, res) => {
  res.sendFile(path.join(distDir, 'index.html'))
})

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`)
})