import bcrypt from 'bcrypt';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const hashed = await bcrypt.hash('Admin123*', 10);
  await prisma.user.create({ data: { name: 'Admin', email: 'admin@empresa.local', password: hashed, role: 'admin' } });
  const areas = ['IT', 'Cocina', 'Seguridad', 'Operaciones', 'Mantenimiento', 'Recursos Humanos'];
  for (const name of areas) {
    await prisma.area.create({ data: { name } });
  }
  await prisma.meetingRoom.createMany({ data: [{ name: 'Sala Principal' }, { name: 'Sala Operaciones' }, { name: 'Sala Gerencia' }] });
  await prisma.radio.createMany({ data: [{ code: 'R-001', brand: 'Motorola', model: 'XTR', serial: 'SN001', type: 'UHF' }, { code: 'R-002', brand: 'Kenwood', model: 'KWD', serial: 'SN002', type: 'VHF' }] });
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
