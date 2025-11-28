const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // cria motoristas
  const motorista1 = await prisma.motorista.create({
    data: {
      nome: 'João Silva',
      cpf: '12345678900',
    },
  });

  const motorista2 = await prisma.motorista.create({
    data: {
      nome: 'Maria Oliveira',
      cpf: '98765432100',
    },
  });

  // cria viagens vinculadas
  await prisma.viagem.create({
    data: {
      origem: 'Curitiba',
      destino: 'São Paulo',
      data: new Date('2025-12-01T10:00:00'),
      motoristaId: motorista1.id,
    },
  });

  await prisma.viagem.create({
    data: {
      origem: 'Rio de Janeiro',
      destino: 'Belo Horizonte',
      data: new Date('2025-12-05T14:30:00'),
      motoristaId: motorista2.id,
    },
  });

  console.log('Seed concluído com sucesso!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });