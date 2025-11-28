import * as request from 'supertest';
const app = require('../backend/app');

describe('API Viagens - CRUD', () => {
  let motoristaId: string;
  let viagemId: string;

  // Primeiro cria um motorista para vincular à viagem
  beforeAll(async () => {
    const res = await request(app)
      .post('/motoristas')
      .send({ nome: 'Motorista Viagem', cpf: '98765432100' });

    motoristaId = res.body.id;
  });

  // CREATE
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
    expect(res.body).toHaveProperty('id');
    expect(res.body).toHaveProperty('origem', 'Curitiba');
    expect(res.body).toHaveProperty('motoristaId', motoristaId);

    viagemId = res.body.id;
  });

  // READ (LISTAR)
  it('Deve listar viagens', async () => {
    const res = await request(app).get('/viagens');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  // UPDATE
  it('Deve atualizar uma viagem existente', async () => {
    const res = await request(app)
      .put(`/viagens/${viagemId}`)
      .send({ destino: 'Rio de Janeiro' });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('destino', 'Rio de Janeiro');
  });

  // DELETE
  it('Deve deletar uma viagem existente', async () => {
    const res = await request(app).delete(`/viagens/${viagemId}`);
    expect(res.statusCode).toBe(204);
  });

  // READ (CONFIRMAR DELETE)
  it('Não deve encontrar viagem deletada', async () => {
    const res = await request(app).get(`/viagens/${viagemId}`);
    expect(res.statusCode).toBe(404);
  });
});