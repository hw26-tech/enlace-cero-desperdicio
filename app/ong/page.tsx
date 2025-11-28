'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Leaf, ArrowLeft, Package, Calendar, MapPin, Store, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

interface Donation {
  id: string;
  supermarketName: string;
  foodType: string;
  quantity: string;
  expirationDate: string;
  location: string;
  status: string;
  createdAt: string;
}

export default function ONGPage() {
  const { toast } = useToast();
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [reservingId, setReservingId] = useState<string | null>(null);

  const loadDonations = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/donations?status=disponible');
      if (response?.ok) {
        const data = await response.json();
        setDonations(data?.donations ?? []);
      }
    } catch (error) {
      console.error('Error al cargar donaciones:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDonations();
  }, []);

  const handleReserve = async (donationId: string) => {
    setReservingId(donationId);
    try {
      const response = await fetch(`/api/donations/${donationId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'reservada' }),
      });

      if (response?.ok) {
        toast({
          title: "¡Donación reservada!",
          description: "La donación ha sido reservada exitosamente",
        });
        // Recargar lista
        loadDonations();
      } else {
        throw new Error('Error al reservar');
      }
    } catch (error) {
      console.error('Error:', error);
      toast({
        title: "Error",
        description: "No se pudo reservar la donación",
        variant: "destructive",
      });
    } finally {
      setReservingId(null);
    }
  };

  return (
    <div className="min-h-screen pb-8">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <ArrowLeft className="h-5 w-5 text-blue-600" />
            <Leaf className="h-8 w-8 text-green-600" />
            <h1 className="text-xl font-bold text-green-700">Enlace Cero Desperdicio</h1>
          </Link>
          <div className="flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full">
            <Heart className="h-5 w-5 text-blue-600" />
            <span className="text-sm font-medium text-blue-700">ONG/Receptor</span>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Título */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Donaciones Disponibles</h2>
          <p className="text-gray-600">Encuentra y reserva alimentos para ayudar a tu comunidad</p>
        </motion.div>

        {/* Lista de Donaciones Disponibles */}
        {loading ? (
          <div className="text-center py-16 text-gray-500">
            <div className="animate-pulse">Cargando donaciones disponibles...</div>
          </div>
        ) : donations?.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="mx-auto w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Package className="h-10 w-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No hay donaciones disponibles</h3>
            <p className="text-gray-500">Vuelve pronto para encontrar nuevas donaciones</p>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {donations?.map?.((donation, index) => (
              <motion.div
                key={donation?.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 border-blue-100 hover:border-blue-300">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start mb-2">
                      <CardTitle className="text-xl text-blue-700">{donation?.foodType}</CardTitle>
                      <Badge className="bg-green-500">
                        Disponible
                      </Badge>
                    </div>
                    <CardDescription className="flex items-center gap-1.5">
                      <Store className="h-4 w-4" />
                      {donation?.supermarketName}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Package className="h-4 w-4 text-blue-500" />
                        <span className="font-medium">Cantidad:</span>
                        <span>{donation?.quantity}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="h-4 w-4 text-blue-500" />
                        <span className="font-medium">Vence:</span>
                        <span>{donation?.expirationDate}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="h-4 w-4 text-blue-500" />
                        <span className="font-medium">Ubicación:</span>
                        <span>{donation?.location}</span>
                      </div>
                    </div>
                    <Button
                      onClick={() => handleReserve(donation?.id ?? '')}
                      disabled={reservingId === donation?.id}
                      className="w-full bg-blue-600 hover:bg-blue-700"
                    >
                      {reservingId === donation?.id ? (
                        'Reservando...'
                      ) : (
                        <>
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Reservar Donación
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )) ?? []}
          </div>
        )}
      </div>
    </div>
  );
}
