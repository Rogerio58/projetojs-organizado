import { Router } from 'express';
import { AppDataSource } from '../src/data-source';
import { Motorista } from '../src/entity/Motorista';

const router = Router();
const repo = AppDataSource.getRepository(Motorista);

router.post('/', async (req, res) => {
  const motorista = repo.create(req.body);
  const resultado = await repo.save(motorista);
  res.status(201).json(resultado);
});

router.get('/', async (req, res) => {
  const lista = await repo.find();
  res.json(lista);
});

router.get('/buscar/:cpfInicio', async (req, res) => {
  const { cpfInicio } = req.params;
  const motoristas = await repo.find();
  const encontrado = motoristas.find(m => m.cpf.startsWith(cpfInicio));
  if (encontrado) {
    res.json(encontrado);
  } else {
    res.status(404).json({ erro: 'Motorista não encontrado' });
  }
});

export default router;