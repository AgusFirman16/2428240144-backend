const Kandidat = require('../models/kandidatModel');

const MAX_LIMIT = 50;

exports.list = async (req, res, next) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), MAX_LIMIT);
    const skip = (page - 1) * limit;

    const filter = {};
    if (req.query.fakultasId) {
      filter.fakultasId = req.query.fakultasId;
    }
    if (req.query.search) {
      filter.$or = [
        { nama: { $regex: req.query.search, $options: 'i' } },
        { wakil: { $regex: req.query.search, $options: 'i' } },
        { noUrut: { $regex: req.query.search, $options: 'i' } },
      ];
    }

    const sortBy = req.query.sort || 'noUrut';

    const [items, total] = await Promise.all([
      Kandidat.find(filter)
        .populate('fakultasId', 'kode nama')
        .sort(sortBy)
        .skip(skip)
        .limit(limit),
      Kandidat.countDocuments(filter),
    ]);

    return res.status(200).json({
      status: 'success',
      message: 'Daftar kandidat berhasil diambil',
      data: items,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    return next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const kandidat = await Kandidat.findById(req.params.id).populate('fakultasId', 'kode nama');
    if (!kandidat) {
      return res.status(404).json({
        status: 'error',
        message: 'Kandidat tidak ditemukan',
        data: null,
      });
    }

    return res.status(200).json({
      status: 'success',
      message: 'Detail kandidat berhasil diambil',
      data: kandidat,
    });
  } catch (err) {
    return next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const created = await Kandidat.create(req.body);
    const populated = await created.populate('fakultasId', 'kode nama');

    return res.status(201).json({
      status: 'success',
      message: 'Kandidat berhasil ditambahkan',
      data: populated,
    });
  } catch (err) {
    return next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const updated = await Kandidat.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('fakultasId', 'kode nama');

    if (!updated) {
      return res.status(404).json({
        status: 'error',
        message: 'Kandidat tidak ditemukan',
        data: null,
      });
    }

    return res.status(200).json({
      status: 'success',
      message: 'Kandidat berhasil diperbarui',
      data: updated,
    });
  } catch (err) {
    return next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const deleted = await Kandidat.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({
        status: 'error',
        message: 'Kandidat tidak ditemukan',
        data: null,
      });
    }

    return res.status(200).json({
      status: 'success',
      message: 'Kandidat berhasil dihapus',
      data: deleted,
    });
  } catch (err) {
    return next(err);
  }
};