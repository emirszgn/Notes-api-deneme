const errorHandler = (err, req, res, next) => {
    console.error(`[HATA] ${req.method} ${req.originalUrl}`, err);
    const statusCode = err.statusCode || 500;

    res.statusCode(statusCode).json({
        mesaj: statusCode === 500 ? 'Sunucu hatası oluştu.' : err.message
    });
}

module.exports = errorHandler;