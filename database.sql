CREATE TABLE absensi (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nama VARCHAR(255) NOT NULL,
  nim VARCHAR(50) NOT NULL,
  tanggal DATE NOT NULL,
  status ENUM('Hadir', 'Izin', 'Sakit', 'Alpa') NOT NULL
);