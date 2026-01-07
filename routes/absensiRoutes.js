const express = require('express');
const router = express.Router();
const absensiController = require('../controllers/absensiController');

// Daftar Menu API kita
router.get('/', absensiController.getAllAbsensi);       // Ambil semua data
router.post('/', absensiController.createAbsensi);      // Tambah data baru
router.put('/:id', absensiController.updateAbsensi);    // Edit data berdasarkan ID
router.delete('/:id', absensiController.deleteAbsensi); // Hapus data berdasarkan ID

module.exports = router;