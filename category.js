const pool = require('../config/database');

class Category {
  static async getAll() {
    const [rows] = await pool.execute('SELECT * FROM categories WHERE is_active = TRUE ORDER BY name');
    return rows;
  }

  static async getBySlug(slug) {
    const [rows] = await pool.execute('SELECT * FROM categories WHERE slug = ? AND is_active = TRUE', [slug]);
    return rows[0];
  }
}

module.exports = Category;