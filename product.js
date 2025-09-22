const pool = require('../config/database');

class Product {
  static async getAll() {
    const [rows] = await pool.execute(`
      SELECT p.*, c.name as category_name 
      FROM products p 
      JOIN categories c ON p.category = c.slug 
      WHERE p.is_active = TRUE 
      ORDER BY p.created_at DESC
    `);
    return rows;
  }

  static async getByCategory(category) {
    const [rows] = await pool.execute(
      `SELECT p.*, c.name as category_name 
       FROM products p 
       JOIN categories c ON p.category = c.slug 
       WHERE p.category = ? AND p.is_active = TRUE 
       ORDER BY p.price ASC`,
      [category]
    );
    return rows;
  }

  static async getById(id) {
    const [rows] = await pool.execute(
      `SELECT p.*, c.name as category_name 
       FROM products p 
       JOIN categories c ON p.category = c.slug 
       WHERE p.id = ? AND p.is_active = TRUE`,
      [id]
    );
    return rows[0];
  }

  static async create(product) {
    const { name, description, price, old_price, category, image_url, rating, badge, stock_quantity } = product;
    const [result] = await pool.execute(
      `INSERT INTO products (name, description, price, old_price, category, image_url, rating, badge, stock_quantity) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, description, price, old_price, category, image_url, rating, badge, stock_quantity]
    );
    return result.insertId;
  }
}

module.exports = Product;