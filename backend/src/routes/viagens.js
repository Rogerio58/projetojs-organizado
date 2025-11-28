const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// rota para criar viagem
router.post('/', async (req, res) => {
  try {
    const { origem, destino, data, motoristaId } = req.body;

    if (!motoristaId) {
      return res.status(400).json({ error: 'motoristaId obrigatório' });
    }
    if (!data || isNaN(Date.parse(data))) {
      return res.status(400).json({ error: 'Data inválida' });
    }

    const motorista = await prisma.motorista.findUnique({
      where: { id: motoristaId }
    });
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

    return res.status(201).json(novaViagem);
  } catch (err) {
    console.error('Erro ao criar viagem:', err);
    return res.status(500).json({ error: 'Erro interno ao criar viagem' });
  }
});

// rota para listar viagens
router.get('/', async (req, res) => {
  try {
    const viagens = await prisma.viagem.findMany({
      include: {
        motorista: true, // traz os dados do motorista junto
      },
    });
    res.json(viagens);
  } catch (err) {
    console.error('Erro ao listar viagens:', err);
    res.status(500).json({ error: 'Erro ao listar viagens' });
  }
});

module.exports = router;