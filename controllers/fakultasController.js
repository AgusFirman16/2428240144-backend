const Fakultas = require('../models/fakultas');

exports.list = async (req, res, next) => {
  try {
    const data = await Fakultas.find().sort({ kode: 1 });
    return res.status(200).json({
      status: 'success',
      message: 'Daftar fakultas berhasil diambil',
      data,
    });
  } catch (err) {
    return next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const fakultas = await Fakultas.create(req.body);
    return res.status(201).json({
      status: 'success',
      message: 'Fakultas berhasil ditambahkan',
      data: fakultas,
    });
  } catch (err) {
    return next(err);
  }
};