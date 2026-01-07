const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

// Memanggil rute yang sudah kita buat
const absensiRoutes = require('./routes/absensiRoutes');

const app = express();

// Middleware (agar server bisa menerima data JSON dan izin akses dari luar)
app.use(cors());
app.use(bodyParser.json());

// Menggunakan rute absensi. 
// Artinya, semua URL nanti akan dimulai dengan /absensi
app.use('/absensi', absensiRoutes);

// Menjalankan server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server berhasil berjalan di http://localhost:${PORT}`);
});