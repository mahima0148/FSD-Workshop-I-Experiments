function notFound(req, res) {
  res.status(404).json({ success: false, error: `Route ${req.method} ${req.originalUrl} not found` });
}

function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  res.status(status).json({
    success: false,
    error: err.message || "Internal Server Error",
    status
  });
}

module.exports = { notFound, errorHandler };
