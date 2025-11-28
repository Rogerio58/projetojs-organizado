import * as request from 'supertest';
const app = require('../backend/app');

describe('API Viagens - CRUD', () => {
  let motoristaId: string;
  let viagemId: string;

  beforeAll(async () => {
    const res = await request(app)
      .post('/motoristas')
      .send({ nome: 'Motorista Viagem', cpf: '98765432100' });

    motoristaId = res.body.id;
  });

  it('Deve criar uma viagem vinculada a um motorista', async () => {
    const res = await request(app)
      .post('/viagens')
      .send({
        origem: 'Curitiba',
        destino: 'São Paulo',
        data: '2025-11-21',
        motoristaId: motoristaId
      });

    expect(res.statusCode).toBe(201);
    viagemId = res.body.id;
  });

  // demais testes...
});