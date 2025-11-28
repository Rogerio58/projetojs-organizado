const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

router.post('/', async (req, res) => {
  const { nome, cpf } = req.body;
  if (!cpf) return res.status(400).json({ error: 'CPF obrigatório' });
  if (!/^\d{11}$/.test(cpf)) return res.status(400).json({ error: 'CPF inválido' });

  try {
    const novo = await prisma.motorista.create({
      data: { nome, cpf }
    });
    res.status(201).json(novo);
  } catch (err) {
    res.status(400).json({ error: 'CPF duplicado' });
  }
});

router.get('/', async (req, res) => {
  const motoristas = await prisma.motorista.findMany();
  res.json(motoristas);
});

router.get('/:id', async (req, res) => {
  const motorista = await prisma.motorista.findUnique({ where: { id: req.params.id } });
  if (!motorista) return res.status(404).json({ error: 'Motorista não encontrado' });
  res.json(motorista);
});

router.put('/:id', async (req, res) => {
  try {
    const motorista = await prisma.motorista.update({
      where: { id: req.params.id },
      data: { nome: req.body.nome }
    });
    res.json(motorista);
  } catch {
    res.status(404).json({ error: 'Motorista não encontrado' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await prisma.motorista.delete({ where: { id: req.params.id } });
    res.status(204).send();
  } catch {
    res.status(404).json({ error: 'Motorista não encontrado' });
  }
});

module.exports = router;