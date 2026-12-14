const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

function signToken(user) {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
  );
}

exports.register = async (req, res, next) => {
  try {
    const { nama, email, password, role, alamat } = req.body;

    if (!password || password.length < 6) {
      return res.status(400).json({
        status: 'error',
        message: 'Password wajib diisi minimal 6 karakter',
        data: null,
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      nama,
      email,
      password: hashedPassword,
      role: role === 'admin' ? 'admin' : 'user',
      alamat,
    });

    const token = signToken(user);

    return res.status(201).json({
      status: 'success',
      message: 'Registrasi berhasil',
      data: {
        token,
        user: {
          _id: user._id,
          nama: user.nama,
          email: user.email,
          role: user.role,
          alamat: user.alamat,
        },
      },
    });
  } catch (err) {
    return next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Email dan password wajib diisi',
        data: null,
      });
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user) {
      return res.status(401).json({
        status: 'error',
        message: 'Email atau password salah',
        data: null,
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        status: 'error',
        message: 'Email atau password salah',
        data: null,
      });
    }

    const token = signToken(user);

    return res.status(200).json({
      status: 'success',
      message: 'Login berhasil',
      data: {
        token,
        user: {
          _id: user._id,
          nama: user.nama,
          email: user.email,
          role: user.role,
          alamat: user.alamat,
        },
      },
    });
  } catch (err) {
    return next(err);
  }
};

exports.getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'Pengguna tidak ditemukan',
        data: null,
      });
    }

    return res.status(200).json({
      status: 'success',
      message: 'Profil pengguna berhasil diambil',
      data: user,
    });
  } catch (err) {
    return next(err);
  }
};