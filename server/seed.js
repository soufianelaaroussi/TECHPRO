import { initDb, saveDb, getDb } from './db.js'
import { productData } from '../src/data/products.js'

const reset = () => {
  const db = getDb()
  db.exec('DELETE FROM products; DELETE FROM categories; DELETE FROM features;')
}

const seedCategories = () => {
  const db = getDb()
  for (const c of productData.categories) {
    console.log('Inserting category:', c.name, c.description, c.icon)
    db.exec(`INSERT INTO categories (id, name, description, icon) VALUES (${c.id}, '${c.name}', '${c.description}', '${c.icon}')`)
  }
}

const seedFeatures = () => {
  const db = getDb()
  let id = 1
  for (const f of productData.features) {
    console.log('Inserting feature:', f.title, f.description, f.icon)
    db.exec(`INSERT INTO features (id, icon, title, description) VALUES (${id++}, '${f.icon}', '${f.title}', '${f.description}')`)
  }
}

const seedProducts = () => {
  const db = getDb()
  
  for (const p of productData.products) {
    console.log('Inserting product:', p.name, p.category)
    const categoryId = p.category === 'Laptops' ? 1 : 2 // Hardcode for now
    const sql = `INSERT INTO products (
      id, name, category_id, category, subcategory, price, originalPrice, discount, rating, reviews, brand, inStock, specs_json
    ) VALUES (
      ${p.id}, 
      '${p.name}', 
      ${categoryId}, 
      '${p.category}', 
      '${p.subcategory}', 
      ${p.price}, 
      ${p.originalPrice || 'NULL'}, 
      ${p.discount || 'NULL'}, 
      ${p.rating || 'NULL'}, 
      ${p.reviews || 'NULL'}, 
      '${p.brand || ''}', 
      ${p.inStock ? 1 : 0}, 
      '${JSON.stringify(p.specs || {}).replace(/'/g, "''")}'
    )`
    db.exec(sql)
  }
}

const main = async () => {
  await initDb()
  reset()
  seedCategories()
  seedFeatures()
  seedProducts()
  saveDb()
  console.log('Database seeded successfully')
}

main().catch(console.error)


