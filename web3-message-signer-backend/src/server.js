const app = require('./app');

const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';

const server = app.listen(PORT, () => {
});

process.on('SIGTERM', () => {
  server.close(() => {
  });
});

process.on('SIGINT', () => {
  server.close(() => {
  });
});

module.exports = server; 