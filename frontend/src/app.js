const express = require('express');
const app = express();

app.use(express.json());

// rota simples para teste
app.get('/status', (req, res) => res.json({ ok: true }));

// importa e usa as rotas
const motoristasRouter = require('./routes/motoristas');
const viagensRouter = require('./routes/viagens');

app.use('/motoristas', motoristasRouter);
app.use('/viagens', viagensRouter);

module.exports = app;