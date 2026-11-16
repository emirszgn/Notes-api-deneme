const express = require('express');
const app = express();
const logger = require('./middleware/logger');
const routes = require('./routes/notlar');
const errorHandler = require('./middleware/errorHandler');

app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
    res.send('Merhaba, Express.js sunucusu çalışıyor!');
});

app.use('/api/notlar', routes);

app.use((req, res) => {
    res.status(404).json({ mesaj: 'Adres bulunamadı.' });
});

app.use(errorHandler);

module.exports = app;