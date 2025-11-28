// app/api/donations/[id]/route.ts

import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

// PATCH - Actualizar donación (reservar)
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params ?? {};
    const body = await request.json();
    const { status } = body ?? {};

    if (!id) {
      return NextResponse.json(
        { error: 'ID de donación requerido' },
        { status: 400 }
      );
    }

    if (!status) {
      return NextResponse.json(
        { error: 'Estado requerido' },
        { status: 400 }
      );
    }

    // Simulamos la actualización devolviendo datos de prueba
    const donation = {
      id,
      supermarketName: 'Supermercado Demo',
      foodType: 'Alimentos Varios',
      quantity: '10 kg',
      expirationDate: '2025-12-01',
      location: 'Venezuela',
      status,
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json({ donation });
  } catch (error) {
    console.error('Error al actualizar donación:', error);
    return NextResponse.json(
      { error: 'Error al actualizar donación' },
      { status: 500 }
    );
  }
}
