function errorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      status: 'error',
      message: 'Format JSON tidak valid',
      data: null,
    });
  }

  if (err.name === 'ValidationError') {
    const firstMessage = Object.values(err.errors)[0]?.message || 'Data tidak valid';
    return res.status(400).json({
      status: 'error',
      message: firstMessage,
      data: null,
    });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({
      status: 'error',
      message: `Format ID tidak valid untuk field ${err.path}`,
      data: null,
    });
  }

  if (err.code === 11000) {
    const duplicateField = Object.keys(err.keyValue || {})[0] || 'Data';
    return res.status(409).json({
      status: 'error',
      message: `${duplicateField} sudah terdaftar`,
      data: null,
    });
  }

  console.error(err.stack || err);
  return res.status(500).json({
    status: 'error',
    message: 'Terjadi kesalahan pada server',
    data: null,
  });
}

module.exports = errorHandler;