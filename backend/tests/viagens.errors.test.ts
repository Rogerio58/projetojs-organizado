import * as request from 'supertest';
const app = require('../backend/app');

describe('API Viagens - Cenários de Erro', () => {
  let motoristaId: string;

  // Criar um motorista válido para usar nos testes
  beforeAll(async () => {
    const res = await request(app)
      .post('/motoristas')
      .send({ nome: 'Motorista Erro', cpf: '11122233344' });

    motoristaId = res.body.id;
  });

  it('Não deve criar viagem sem motoristaId', async () => {
    const res = await request(app)
      .post('/viagens')
      .send({
        origem: 'Curitiba',
        destino: 'São Paulo',
        data: '2025-11-21'
        // faltando motoristaId
      });

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('Não deve criar viagem com motorista inexistente', async () => {
    const res = await request(app)
      .post('/viagens')
      .send({
        origem: 'Curitiba',
        destino: 'São Paulo',
        data: '2025-11-21',
        motoristaId: 'uuid-invalido'
      });

    expect(res.statusCode).toBe(404);
    expect(res.body).toHaveProperty('error');
  });

  it('Não deve criar viagem com data inválida', async () => {
    const res = await request(app)
      .post('/viagens')
      .send({
        origem: 'Curitiba',
        destino: 'São Paulo',
        data: 'data-invalida',
        motoristaId: motoristaId
      });

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('Não deve atualizar viagem inexistente', async () => {
    const res = await request(app)
      .put('/viagens/uuid-invalido')
      .send({ destino: 'Rio de Janeiro' });

    expect(res.statusCode).toBe(404);
    expect(res.body).toHaveProperty('error');
  });

  it('Não deve deletar viagem inexistente', async () => {
    const res = await request(app).delete('/viagens/uuid-invalido');
    expect(res.statusCode).toBe(404);
    expect(res.body).toHaveProperty('error');
  });
});