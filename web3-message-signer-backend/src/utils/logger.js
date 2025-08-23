class Logger {
  static info(message, data = {}) {
  }

  static success(message, data = {}) {
  }

  static warn(message, data = {}) {
  }

  static error(message, error = null) {
  }

  static debug(message, data = {}) {
    if (process.env.NODE_ENV === 'development') {
    }
  }

  static request(req, res, next) {
    const start = Date.now();
    
    res.on('finish', () => {
      const duration = Date.now() - start;
      const status = res.statusCode;
      const method = req.method;
      const url = req.originalUrl;
      const userAgent = req.get('User-Agent') || 'Unknown';
      
      if (status >= 400) {
        this.error(`${method} ${url} - ${status} - ${duration}ms`, { userAgent });
      } else {
        this.info(`${method} ${url} - ${status} - ${duration}ms`, { userAgent });
      }
    });
    
    next();
  }
}

module.exports = Logger; 