// app/api/donations/route.ts

import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

// Datos de prueba (simulando la BD)
const demoData = [
  {
    id: '1',
    supermarketName: 'Supermercado Central',
    foodType: 'Frutas y Verduras',
    quantity: '15 kg',
    expirationDate: '2025-11-30',
    location: 'Caracas, Venezuela',
    status: 'disponible',
    createdAt: '2025-11-27T10:00:00Z',
  },
  {
    id: '2',
    supermarketName: 'Automercado',
    foodType: 'Pan y Panadería',
    quantity: '20 unidades',
    expirationDate: '2025-11-28',
    location: 'Valencia, Venezuela',
    status: 'disponible',
    createdAt: '2025-11-27T11:00:00Z',
  },
  {
    id: '3',
    supermarketName: 'Excelsior Gama',
    foodType: 'Lácteos',
    quantity: '10 litros',
    expirationDate: '2025-12-01',
    location: 'Maracaibo, Venezuela',
    status: 'reservado',
    createdAt: '2025-11-27T12:00:00Z',
  },
];

// GET - Listar donaciones
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request?.url ?? '');
    const supermarket = searchParams?.get('supermarket');
    const status = searchParams?.get('status');

    let donations = [...demoData];

    if (supermarket) {
      donations = donations.filter(d => d.supermarketName === supermarket);
    }

    if (status) {
      donations = donations.filter(d => d.status === status);
    }

    return NextResponse.json({ donations });
  } catch (error) {
    console.error('Error al obtener donaciones:', error);
    return NextResponse.json(
      { error: 'Error al obtener donaciones' },
      { status: 500 }
    );
  }
}

// POST - Crear nueva donación
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { supermarketName, foodType, quantity, expirationDate, location } = body ?? {};

    if (!supermarketName || !foodType || !quantity || !expirationDate || !location) {
      return NextResponse.json(
        { error: 'Todos los campos son requeridos' },
        { status: 400 }
      );
    }

    const donation = {
      id: String(demoData.length + 1),
      supermarketName,
      foodType,
      quantity,
      expirationDate,
      location,
      status: 'disponible',
      createdAt: new Date().toISOString(),
    };

    // En modo demo, solo devolvemos la donación sin guardarla realmente
    return NextResponse.json({ donation }, { status: 201 });
  } catch (error) {
    console.error('Error al crear donación:', error);
    return NextResponse.json(
      { error: 'Error al crear donación' },
      { status: 500 }
    );
  }
}