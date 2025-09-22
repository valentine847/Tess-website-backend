const pool = require('../config/database');

class Contact {
  static async getAll() {
    const [rows] = await pool.execute('SELECT * FROM contacts ORDER BY created_at DESC');
    return rows;
  }

  static async getById(id) {
    const [rows] = await pool.execute('SELECT * FROM contacts WHERE id = ?', [id]);
    return rows[0];
  }

  static async create(contact) {
    const { name, email, phone, subject, message, product_interested } = contact;
    const [result] = await pool.execute(
      `INSERT INTO contacts (name, email, phone, subject, message, product_interested) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [name, email, phone, subject, message, product_interested]
    );
    return result.insertId;
  }

  static async updateStatus(id, status) {
    const [result] = await pool.execute(
      'UPDATE contacts SET status = ? WHERE id = ?',
      [status, id]
    );
    return result.affectedRows;
  }
}

module.exports = Contact;