const express = require('express');
const tariflerRouter = require('./tarifler/tarifler-router');

const server = express();

server.use(express.json());
server.use('/api/tarifler', tariflerRouter);

server.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    message: err.message || 'Sunucu hatası oluştu',
  });
});

module.exports = server;