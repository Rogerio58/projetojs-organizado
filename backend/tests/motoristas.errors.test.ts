import * as request from 'supertest';
const app = require('../backend/app');

describe('API Motoristas - Cenários de Erro', () => {
  let motoristaId: string;

  beforeAll(async () => {
    // Cria um motorista válido para usar nos testes
    const res = await request(app)
      .post('/motoristas')
      .send({ nome: 'Motorista Erro', cpf: '99988877766' });

    motoristaId = res.body.id;
  });

  it('Não deve criar motorista sem CPF', async () => {
    const res = await request(app)
      .post('/motoristas')
      .send({ nome: 'Sem CPF' });

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('Não deve criar motorista com CPF inválido', async () => {
    const res = await request(app)
      .post('/motoristas')
      .send({ nome: 'CPF Inválido', cpf: '123' }); // CPF muito curto

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('Não deve permitir CPF duplicado', async () => {
    const res = await request(app)
      .post('/motoristas')
      .send({ nome: 'Duplicado', cpf: '99988877766' }); // mesmo CPF do beforeAll

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('Não deve atualizar motorista inexistente', async () => {
    const res = await request(app)
      .put('/motoristas/uuid-invalido')
      .send({ nome: 'Motorista Fantasma' });

    expect(res.statusCode).toBe(404);
    expect(res.body).toHaveProperty('error');
  });

  it('Não deve deletar motorista inexistente', async () => {
    const res = await request(app).delete('/motoristas/uuid-invalido');
    expect(res.statusCode).toBe(404);
    expect(res.body).toHaveProperty('error');
  });
});