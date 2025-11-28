const express = require('express');
const { PrismaClient } = require('@prisma/client');

const app = express();
app.use(express.json());

// inicializa o Prisma Client
const prisma = new PrismaClient();

// rota inicial
app.get('/', (req, res) => {
  res.send('Servidor funcionando e conectado ao PostgreSQL via Prisma!');
});

// rota para listar motoristas
app.get('/motorista', async (req, res) => {
  try {
    const motoristas = await prisma.motorista.findMany();
    res.json(motoristas);
  } catch (err) {
    console.error('Erro ao consultar motorista:', err);
    res.status(500).json({ error: 'Erro ao consultar motorista' });
  }
});

// rota para criar motorista
app.post('/motorista', async (req, res) => {
  try {
    const { nome, cpf } = req.body;
    const novoMotorista = await prisma.motorista.create({
      data: { nome, cpf },
    });
    res.json(novoMotorista);
  } catch (err) {
    console.error('Erro ao criar motorista:', err);
    res.status(500).json({ error: 'Erro ao criar motorista' });
  }
});

// rota para listar viagens
app.get('/viagem', async (req, res) => {
  try {
    const viagens = await prisma.viagem.findMany({
      include: { motorista: true }
    });
    res.json(viagens);
  } catch (err) {
    console.error('Erro ao consultar viagens:', err);
    res.status(500).json({ error: 'Erro ao consultar viagens' });
  }
});

// rota para criar viagem
app.post('/viagem', async (req, res) => {
  try {
    const { origem, destino, data, motoristaId } = req.body;

    if (!motoristaId) {
      return res.status(400).json({ error: 'motoristaId obrigatório' });
    }
    if (!data || isNaN(Date.parse(data))) {
      return res.status(400).json({ error: 'Data inválida' });
    }

    const motorista = await prisma.motorista.findUnique({ where: { id: motoristaId } });
    if (!motorista) {
      return res.status(404).json({ error: 'Motorista não encontrado' });
    }

    const novaViagem = await prisma.viagem.create({
      data: {
        origem,
        destino,
        data: new Date(data),
        motoristaId
      }
    });

    res.status(201).json(novaViagem);
  } catch (err) {
    console.error('Erro ao criar viagem:', err);
    res.status(500).json({ error: 'Erro ao criar viagem' });
  }
});

// rota para listar viagens de um motorista específico
app.get('/motorista/:id/viagens', async (req, res) => {
  try {
    const motoristaId = parseInt(req.params.id);

    const motorista = await prisma.motorista.findUnique({
      where: { id: motoristaId },
      include: { viagens: true }
    });

    if (!motorista) {
      return res.status(404).json({ error: 'Motorista não encontrado' });
    }

    res.json(motorista.viagens);
  } catch (err) {
    console.error('Erro ao consultar viagens do motorista:', err);
    res.status(500).json({ error: 'Erro ao consultar viagens do motorista' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});