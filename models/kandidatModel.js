const mongoose = require('mongoose');

const kandidatSchema = new mongoose.Schema(
  {
    noUrut: {
      type: String,
      required: [true, 'Nomor urut wajib diisi'],
      trim: true,
      unique: true,
    },
    nama: {
      type: String,
      required: [true, 'Nama calon ketua wajib diisi'],
      trim: true,
    },
    wakil: {
      type: String,
      required: [true, 'Nama calon wakil wajib diisi'],
      trim: true,
    },
    jumlahPendukung: {
      type: Number,
      required: [true, 'Jumlah pendukung wajib diisi'],
      min: [0, 'Jumlah pendukung tidak boleh negatif'],
      default: 0,
    },
    jalur: {
      type: [String],
      default: [],
    },
    profil: {
      visi: {
        type: String,
        required: [true, 'Visi kandidat wajib diisi'],
        trim: true,
      },
      misi: {
        type: String,
        required: [true, 'Misi kandidat wajib diisi'],
        trim: true,
      },
    },
    fakultasId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Fakultas',
      required: [true, 'Fakultas wajib dipilih'],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model('Kandidat', kandidatSchema);