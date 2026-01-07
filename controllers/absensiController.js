const db = require('../config/db');

// Tampil Data (Read)
exports.getAllAbsensi = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM absensi');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Tambah Data (Create)
exports.createAbsensi = async (req, res) => {
  const { nama, nim, tanggal, status } = req.body;
  try {
    await db.query('INSERT INTO absensi (nama, nim, tanggal, status) VALUES (?, ?, ?, ?)', 
    [nama, nim, tanggal, status]);
    res.json({ message: "Data berhasil ditambahkan!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Edit Data (Update)
exports.updateAbsensi = async (req, res) => {
  const { id } = req.params;
  const { nama, nim, tanggal, status } = req.body;
  try {
    await db.query('UPDATE absensi SET nama=?, nim=?, tanggal=?, status=? WHERE id=?', 
    [nama, nim, tanggal, status, id]);
    res.json({ message: "Data berhasil diupdate!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Hapus Data (Delete)
exports.deleteAbsensi = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('DELETE FROM absensi WHERE id=?', [id]);
    res.json({ message: "Data berhasil dihapus!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};