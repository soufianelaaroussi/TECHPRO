import initSqlJs from 'sql.js'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const dbPath = path.resolve(__dirname, 'data.sqlite')

let SQL = null
let db = null

export const initDb = async () => {
  if (db) return db
  
  SQL = await initSqlJs()
  
  // Load existing database or create new one
  let data = null
  try {
    data = fs.readFileSync(dbPath)
  } catch (e) {
    // File doesn't exist, create new database
  }
  
  db = new SQL.Database(data)
  
  // Initialize schema if not exists
  db.exec(`
    PRAGMA foreign_keys = OFF;
    
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT,
      icon TEXT
    );

    CREATE TABLE IF NOT EXISTS features (
      id INTEGER PRIMARY KEY,
      icon TEXT,
      title TEXT,
      description TEXT
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      category_id INTEGER,
      category TEXT NOT NULL,
      subcategory TEXT,
      price REAL NOT NULL,
      originalPrice REAL,
      discount INTEGER,
      rating REAL,
      reviews INTEGER,
      brand TEXT,
      inStock INTEGER,
      specs_json TEXT
    );

    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_number TEXT UNIQUE NOT NULL,
      customer_name TEXT NOT NULL,
      customer_email TEXT NOT NULL,
      customer_phone TEXT,
      shipping_address TEXT NOT NULL,
      billing_address TEXT,
      items_json TEXT NOT NULL,
      subtotal REAL NOT NULL,
      tax REAL DEFAULT 0,
      shipping REAL DEFAULT 0,
      total REAL NOT NULL,
      status TEXT DEFAULT 'pending',
      payment_method TEXT,
      payment_status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `)
  
  return db
}

export const saveDb = () => {
  if (db) {
    const data = db.export()
    fs.writeFileSync(dbPath, data)
  }
}

export const getDb = () => db


