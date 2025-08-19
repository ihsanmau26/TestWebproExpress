const mysql = require("mysql2/promise");

const dbConfig = {
  host: "localhost",
  user: "root",
  password: "",
  database: "testwebpro",
};

const pool = mysql.createPool(dbConfig);

class Patient {
  static async create(nama, umur, alamat, tanggalmasuk) {
    const [result] = await pool.query(
      "INSERT INTO patients (nama, umur, alamat, tanggalmasuk, created_at, updated_at) VALUES (?, ?, ?, ?, NOW(), NOW())",
      [nama, umur, alamat, tanggalmasuk]
    );
    return {
      id: result.insertId,
      nama,
      umur,
      alamat,
      tanggalmasuk,
      created_at: new Date(),
      updated_at: new Date(),
    };
  }

  static async findAll() {
    const [rows] = await pool.query("SELECT * FROM patients");
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.query("SELECT * FROM patients WHERE id = ?", [
      id,
    ]);
    return rows[0];
  }

  static async update(id, nama, umur, alamat, tanggalmasuk) {
    const [result] = await pool.query(
      "UPDATE patients SET nama = ?, umur = ?, alamat = ?, tanggalmasuk = ?, updated_at = NOW() WHERE id = ?",
      [nama, umur, alamat, tanggalmasuk, id]
    );
    return result.affectedRows > 0
      ? { id, nama, umur, alamat, tanggalmasuk, updated_at: new Date() }
      : null;
  }

  static async delete(id) {
    const [result] = await pool.query("DELETE FROM patients WHERE id = ?", [
      id,
    ]);
    return result.affectedRows > 0;
  }
}

module.exports = Patient;
