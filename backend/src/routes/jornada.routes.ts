import { Router } from 'express';
import { AppDataSource } from '../src/data-source';
import { Jornada } from '../src/entity/Jornada';

const router = Router();
const repo = AppDataSource.getRepository(Jornada);

router.post('/', async (req, res) => {
  const jornada = repo.create(req.body);
  const resultado = await repo.save(jornada);
  res.status(201).json(resultado);
});

router.get('/', async (req, res) => {
  const lista = await repo.find();
  res.json(lista);
});

router.post('/inicio', async (req, res) => {
  const { motoristaId, descricao, qrcode, localizacao } = req.body;
  const agora = new Date();
  const data = agora.toISOString().slice(0, 10);
  const horaInicio = agora.toTimeString().slice(0, 5);

  const nova = repo.create({
    motoristaId,
    data,
    horaInicio,
    horaFim: '',
    descricao: descricao || 'Início de jornada',
    qrcode,
    localizacao,
  });

  await repo.save(nova);
  res.status(201).json(nova);
});

export default router;