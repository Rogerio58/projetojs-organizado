const express = require('express');
const { PrismaClient } = require('@prisma/client');

const app = express();
app.use(express.json());

const prisma = new PrismaClient();

/**
 * LOGIN
 * Valida CPF e retorna motorista
 */
app.post('/login', async (req, res) => {
  const { cpf } = req.body;
  const motorista = await prisma.motorista.findUnique({ where: { cpf } });
  if (!motorista) return res.status(404).json({ error: 'Motorista não encontrado' });
  res.json(motorista);
});

/**
 * INÍCIO DE JORNADA
 */
app.post('/inicio-jornada', async (req, res) => {
  const { motoristaId, latitude, longitude } = req.body;

  // verificar se já existe jornada aberta hoje
  const hoje = new Date();
  const inicioDia = new Date(hoje.setHours(0,0,0,0));
  const fimDia = new Date(hoje.setHours(23,59,59,999));

  const jornadaAberta = await prisma.jornada.findFirst({
    where: {
      motoristaId,
      inicio: { gte: inicioDia, lte: fimDia },
      fim: null
    }
  });

  if (jornadaAberta) {
    return res.status(400).json({ error: 'Já existe jornada aberta hoje' });
  }

  const jornada = await prisma.jornada.create({
    data: {
      motoristaId,
      inicio: new Date(),
      latitudeIni: latitude,
      longitudeIni: longitude
    }
  });

  res.status(201).json(jornada);
});

/**
 * FIM DE JORNADA
 */
app.post('/fim-jornada', async (req, res) => {
  const { motoristaId, latitude, longitude } = req.body;

  const jornadaAberta = await prisma.jornada.findFirst({
    where: { motoristaId, fim: null }
  });

  if (!jornadaAberta) {
    return res.status(404).json({ error: 'Nenhuma jornada aberta encontrada' });
  }

  const jornada = await prisma.jornada.update({
    where: { id: jornadaAberta.id },
    data: {
      fim: new Date(),
      latitudeFim: latitude,
      longitudeFim: longitude
    }
  });

  res.json(jornada);
});

/**
 * INÍCIO DE VIAGEM
 */
app.post('/inicio-viagem', async (req, res) => {
  const { motoristaId, latitude, longitude } = req.body;

  const viagemAberta = await prisma.viagem.findFirst({
    where: { motoristaId, fim: null }
  });

  if (viagemAberta) {
    return res.status(400).json({ error: 'Já existe viagem aberta' });
  }

  const viagem = await prisma.viagem.create({
    data: {
      motoristaId,
      inicio: new Date(),
      latitudeIni: latitude,
      longitudeIni: longitude
    }
  });

  res.status(201).json(viagem);
});

/**
 * FIM DE VIAGEM
 */
app.post('/fim-viagem', async (req, res) => {
  const { motoristaId, latitude, longitude } = req.body;

  const viagemAberta = await prisma.viagem.findFirst({
    where: { motoristaId, fim: null }
  });

  if (!viagemAberta) {
    return res.status(404).json({ error: 'Nenhuma viagem aberta encontrada' });
  }

  const viagem = await prisma.viagem.update({
    where: { id: viagemAberta.id },
    data: {
      fim: new Date(),
      latitudeFim: latitude,
      longitudeFim: longitude
    }
  });

  res.json(viagem);
});

/**
 * EVENTOS
 */
app.post('/eventos', async (req, res) => {
  const { motoristaId, tipo, latitude, longitude } = req.body;

  const evento = await prisma.evento.create({
    data: {
      motoristaId,
      tipo,
      data: new Date(),
      latitude,
      longitude
    }
  });

  res.status(201).json(evento);
});

/**
 * RELATÓRIOS INDIVIDUAIS
 */
app.get('/relatorios/:motoristaId', async (req, res) => {
  const motoristaId = parseInt(req.params.motoristaId);

  const jornadas = await prisma.jornada.findMany({ where: { motoristaId } });
  const viagens = await prisma.viagem.findMany({ where: { motoristaId } });
  const eventos = await prisma.evento.findMany({ where: { motoristaId } });

  res.json({ jornadas, viagens, eventos });
});

/**
 * ALERTAS
 */
app.get('/alertas/:motoristaId', async (req, res) => {
  const motoristaId = parseInt(req.params.motoristaId);
  const alertas = [];

  const jornadaAberta = await prisma.jornada.findFirst({ where: { motoristaId, fim: null } });
  if (jornadaAberta) alertas.push('Jornada aberta sem fim.');

  const viagemAberta = await prisma.viagem.findFirst({ where: { motoristaId, fim: null } });
  if (viagemAberta) alertas.push('Viagem aberta sem fim.');

  const horaAtual = new Date().getHours();
  if (horaAtual >= 17 && horaAtual <= 20) {
    alertas.push('Lembrete: jornada ultrapassando horário normal.');
  }

  res.json(alertas);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});