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

  // Criar admin
  const adminPassword = await bcrypt.hash('admin123', 10);
  
  await prisma.usuario.upsert({
    where: { email: 'admin@escola.com' },
    update: {},
    create: {
      nome: 'Admin',
      apelido: 'Admin',
      email: 'admin@escola.com',
      senha: adminPassword,
      role: UserRole.admin,
      ativo: true,
    },
  });

  // Criar professor
  const professorPassword = await bcrypt.hash('professor123', 10);
  
  await prisma.usuario.upsert({
    where: { email: 'professor@escola.com' },
    update: {},
    create: {
      nome: 'Professor',
      apelido: 'Silva',
      email: 'professor@escola.com',
      senha: professorPassword,
      role: UserRole.professor,
      ativo: true,
    },
  });

  // Criar secretaria
  const secretariaPassword = await bcrypt.hash('secretaria123', 10);
  
  await prisma.usuario.upsert({
    where: { email: 'secretaria@escola.com' },
    update: {},
    create: {
      nome: 'Secretária',
      apelido: 'Souza',
      email: 'secretaria@escola.com',
      senha: secretariaPassword,
      role: UserRole.secretaria,
      ativo: true,
    },
  });

  // Criar RH
  const rhPassword = await bcrypt.hash('rh123', 10);
  
  await prisma.usuario.upsert({
    where: { email: 'rh@escola.com' },
    update: {},
    create: {
      nome: 'RH Santos',
      apelido: 'Santos',
      email: 'rh@escola.com',
      senha: rhPassword,
      role: UserRole.rh,
      ativo: true,
    },
  });

  // Criar aluno
  const alunoPassword = await bcrypt.hash('aluno123', 10);
  
  await prisma.usuario.upsert({
    where: { email: 'aluno@escola.com' },
    update: {},
    create: {
      nome: 'Aluno ',
      apelido: 'Teste',
      email: 'aluno@escola.com',
      senha: alunoPassword,
      role: UserRole.aluno,
      ativo: true,
    },
  });

  console.log('✅ Seed executado com sucesso!');
  console.log('📋 Usuários criados:');
  console.log('  - admin@escola.com (admin)');
  console.log('  - professor@escola.com (professor)');
  console.log('  - secretaria@escola.com (secretaria)');
  console.log('  - rh@escola.com (rh)');
  console.log('  - aluno@escola.com (aluno)');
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