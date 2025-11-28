import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Iniciando seed de la base de datos...');

  // Limpiar datos existentes
  await prisma.donation.deleteMany({});
  console.log('Datos anteriores eliminados');

  // Crear donaciones de ejemplo
  const donaciones = [
    {
      supermarketName: 'Supermercado Central',
      foodType: 'Frutas y Verduras Frescas',
      quantity: '25 kg',
      expirationDate: '2 días',
      location: 'Buenos Aires',
      status: 'disponible',
    },
    {
      supermarketName: 'Supermercado del Norte',
      foodType: 'Pan y Panadería',
      quantity: '40 unidades',
      expirationDate: '1 día',
      location: 'Rosario',
      status: 'disponible',
    },
    {
      supermarketName: 'Mercado Organi',
      foodType: 'Lácteos',
      quantity: '15 litros de leche',
      expirationDate: '3 días',
      location: 'Córdoba',
      status: 'disponible',
    },
    {
      supermarketName: 'Supermercado Central',
      foodType: 'Carnes y Embutidos',
      quantity: '10 kg',
      expirationDate: '2 días',
      location: 'Buenos Aires',
      status: 'disponible',
    },
    {
      supermarketName: 'Mercado Popular',
      foodType: 'Productos Enlatados',
      quantity: '50 latas',
      expirationDate: '6 meses',
      location: 'Mendoza',
      status: 'disponible',
    },
    {
      supermarketName: 'Supermercado del Sur',
      foodType: 'Verduras de Estación',
      quantity: '30 kg',
      expirationDate: '3 días',
      location: 'La Plata',
      status: 'disponible',
    },
    {
      supermarketName: 'Supermercado Central',
      foodType: 'Yogur y Postres',
      quantity: '20 unidades',
      expirationDate: '5 días',
      location: 'Buenos Aires',
      status: 'reservada',
    },
    {
      supermarketName: 'Mercado Fresco',
      foodType: 'Frutas Tropicales',
      quantity: '18 kg',
      expirationDate: '4 días',
      location: 'Mar del Plata',
      status: 'disponible',
    },
  ];

  for (const donacion of donaciones) {
    await prisma.donation.create({
      data: donacion,
    });
  }

  console.log(`✓ Se crearon ${donaciones.length} donaciones de ejemplo`);
  console.log('✓ Seed completado exitosamente!');
}

main()
  .catch((e) => {
    console.error('Error durante el seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
