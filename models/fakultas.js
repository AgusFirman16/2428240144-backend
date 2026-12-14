const mongoose = require('mongoose');

const fakultasSchema = new mongoose.Schema(
  {
    kode: {
      type: String,
      required: [true, 'Kode fakultas wajib diisi'],
      unique: true,
      uppercase: true,
      trim: true,
    },
    nama: {
      type: String,
      required: [true, 'Nama fakultas wajib diisi'],
      trim: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model('Fakultas', fakultasSchema);