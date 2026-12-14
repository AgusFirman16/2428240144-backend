require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('./models/userModel');
const Fakultas = require('./models/fakultas');
const Kandidat = require('./models/kandidatModel');

async function seed() {
  // 1. Koneksi ke MongoDB
  await mongoose.connect(process.env.DB_URI);
  console.log('Terhubung ke MongoDB...');

  // 2. Kosongkan koleksi lama agar tidak duplikat
  await Promise.all([
    User.deleteMany({}),
    Fakultas.deleteMany({}),
    Kandidat.deleteMany({}),
  ]);

  // 3. Buat akun admin & user biasa (password wajib di-hash)
  const adminPassword = await bcrypt.hash('admin123', 10);
  const userPassword = await bcrypt.hash('user123', 10);

  await User.insertMany([
    {
      nama: 'Admin Pemira',
      email: 'admin@mdp.ac.id',
      password: adminPassword,
      role: 'admin',
      alamat: { kota: 'Palembang', provinsi: 'Sumatera Selatan' },
    },
    {
      nama: 'Agus Firman',
      email: 'agus@mdp.ac.id',
      password: userPassword,
      role: 'user',
      alamat: { kota: 'Palembang', provinsi: 'Sumatera Selatan' },
    },
  ]);

  // 4. Buat data induk Fakultas terlebih dahulu
  const fakultasList = await Fakultas.insertMany([
    { kode: 'FIKR', nama: 'Fakultas Ilmu Komputer dan Rekayasa' },
    { kode: 'FEB', nama: 'Fakultas Ekonomi dan Bisnis' },
    { kode: 'FT', nama: 'Fakultas Teknik' },
  ]);

  // 5. Buat data Kandidat dengan relasi fakultasId dari hasil di atas
  await Kandidat.insertMany([
    {
      noUrut: '01',
      nama: 'Raka Pratama',
      wakil: 'Dina Safitri',
      jumlahPendukung: 185,
      jalur: ['Independen', 'BEM'],
      profil: {
        visi: 'Mewujudkan kampus kolaboratif dan transparan.',
        misi: 'Digitalisasi layanan organisasi mahasiswa dan transparansi anggaran.',
      },
      fakultasId: fakultasList[0]._id,
    },
    {
      noUrut: '02',
      nama: 'Bagas Wijaya',
      wakil: 'Nadia Putri',
      jumlahPendukung: 210,
      jalur: ['Koalisi UKM'],
      profil: {
        visi: 'Kampus inklusif berbasis inovasi dan prestasi.',
        misi: 'Memperluas ruang kreativitas mahasiswa serta pendanaan riset.',
      },
      fakultasId: fakultasList[1]._id,
    },
    {
      noUrut: '03',
      nama: 'Fajar Hidayat',
      wakil: 'Siti Rahma',
      jumlahPendukung: 142,
      jalur: ['Himpunan Jurusan'],
      profil: {
        visi: 'Sinergi mahasiswa untuk perubahan berkelanjutan.',
        misi: 'Meningkatkan literasi teknologi dan program pengabdian masyarakat.',
      },
      fakultasId: fakultasList[0]._id,
    },
  ]);

  console.log('Seed berhasil!');
  console.log('Admin : admin@mdp.ac.id / admin123');
  console.log('User  : agus@mdp.ac.id / user123');

  // 6. Tutup koneksi
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed gagal:', err.message);
  process.exit(1);
});