import 'dotenv/config';
import { PrismaClient, UserRole } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL não está definida no .env');
}

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Iniciando seed...');

  const jardin = await prisma.nivelEnsino.create({
    data: {
      nome: 'Jardim',
      codigo: 'JARDIM',
      descricao: 'Educação Infantil (1-4 anos)',
    },
  });

  const primaria = await prisma.nivelEnsino.create({
    data: {
      nome: 'Primária',
      codigo: 'PRIMARIA',
      descricao: 'Ensino Fundamental I (1º ao 5º ano)',
    },
  });

  const secundaria = await prisma.nivelEnsino.create({
    data: {
      nome: 'Secundária',
      codigo: 'SECUNDARIA',
      descricao: 'Ensino Fundamental II (6º ao 9º ano)',
    },
  });

  // Criar preços por ano letivo


  const adminPassword = await bcrypt.hash('admin123', 10);

  await prisma.usuario.upsert({
    where: { email: 'admin@digilab.com' },
    update: {},
    create: {
      nome: 'Admin',
      apelido: 'Admin',
      email: 'admin@digilab.com',
      senha: adminPassword,
      role: UserRole.admin,
      ativo: true,
    },
  });

  // Criar professor
  const professorPassword = await bcrypt.hash('professor123', 10);

  await prisma.usuario.upsert({
    where: { email: 'carlos@digilab.com' },
    update: {},
    create: {
      nome: 'Carlos',
      apelido: 'Silva',
      email: 'carlos@digilab.com',
      senha: professorPassword,
      role: UserRole.professor,
      ativo: true,
    },
  });

  // Criar secretaria
  const secretariaPassword = await bcrypt.hash('secretaria123', 10);

  await prisma.usuario.upsert({
    where: { email: 'secretaria@digilab.com' },
    update: {},
    create: {
      nome: 'Secretária',
      apelido: 'Souza',
      email: 'secretaria@digilab.com',
      senha: secretariaPassword,
      role: UserRole.secretaria,
      ativo: true,
    },
  });

  // Criar RH
  const rhPassword = await bcrypt.hash('rh123', 10);

  await prisma.usuario.upsert({
    where: { email: 'rh@digilab.com' },
    update: {},
    create: {
      nome: 'RH Santos',
      apelido: 'Santos',
      email: 'rh@digilab.com',
      senha: rhPassword,
      role: UserRole.rh,
      ativo: true,
    },
  });

  // Criar aluno
  const alunoPassword = await bcrypt.hash('aluno123', 10);

  await prisma.usuario.upsert({
    where: { email: 'aluno@digilab.com' },
    update: {},
    create: {
      nome: 'Aluno ',
      apelido: 'Teste',
      email: 'aluno@digilab.com',
      senha: alunoPassword,
      role: UserRole.aluno,
      ativo: true,
    },
  });

  await prisma.precoMensalidade.createMany({
    data: [
      { nivelEnsinoId: jardin.id, anoLetivo: 2026, valorMensalidade: 500, valorMatricula: 25000 },
      { nivelEnsinoId: primaria.id, anoLetivo: 2026, valorMensalidade: 1000, valorMatricula: 35000  },
      { nivelEnsinoId: secundaria.id, anoLetivo: 2026, valorMensalidade: 1500, valorMatricula: 45000  },
    ],
  });

  console.log('✅ Seed executado com sucesso!');
  console.log('📋 Usuários criados:');
  console.log('  - admin@digilab.com (admin)');
  console.log('  - professor@digilab.com (professor)');
  console.log('  - secretaria@digilab.com (secretaria)');
  console.log('  - rh@digilab.com (rh)');
  console.log('  - aluno@digilab.com (aluno)');
  console.log('🔑 Senha padrão para todos: admin123');
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });