'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Store, Leaf, ArrowLeft, Package, Calendar, MapPin, Plus } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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

export default function SupermercadoPage() {
  const { toast } = useToast();
  const [supermarketName, setSupermarketName] = useState('');
  const [foodType, setFoodType] = useState('');
  const [quantity, setQuantity] = useState('');
  const [expirationDate, setExpirationDate] = useState('');
  const [location, setLocation] = useState('');
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Cargar donaciones del supermercado
  const loadDonations = async () => {
    if (!supermarketName?.trim()) {
      setDonations([]);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`/api/donations?supermarket=${encodeURIComponent(supermarketName)}`);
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
    const timer = setTimeout(() => {
      loadDonations();
    }, 500);
    return () => clearTimeout(timer);
  }, [supermarketName]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!supermarketName?.trim() || !foodType?.trim() || !quantity?.trim() || !expirationDate?.trim() || !location?.trim()) {
      toast({
        title: "Error",
        description: "Por favor completa todos los campos",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          supermarketName,
          foodType,
          quantity,
          expirationDate,
          location,
        }),
      });

      if (response?.ok) {
        toast({
          title: "¡Donación publicada!",
          description: "Tu donación está ahora disponible para ONGs",
        });
        // Limpiar formulario excepto nombre del supermercado
        setFoodType('');
        setQuantity('');
        setExpirationDate('');
        setLocation('');
        // Recargar donaciones
        loadDonations();
      } else {
        throw new Error('Error al crear donación');
      }
    } catch (error) {
      console.error('Error:', error);
      toast({
        title: "Error",
        description: "No se pudo publicar la donación",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pb-8">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <ArrowLeft className="h-5 w-5 text-green-600" />
            <Leaf className="h-8 w-8 text-green-600" />
            <h1 className="text-xl font-bold text-green-700">Enlace Cero Desperdicio</h1>
          </Link>
          <div className="flex items-center gap-2 px-4 py-2 bg-green-100 rounded-full">
            <Store className="h-5 w-5 text-green-600" />
            <span className="text-sm font-medium text-green-700">Supermercado</span>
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
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Panel de Supermercado</h2>
          <p className="text-gray-600">Publica tus alimentos excedentes y ayuda a reducir el desperdicio</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Formulario de Nueva Donación */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="shadow-lg border-green-200">
              <CardHeader className="bg-gradient-to-r from-green-50 to-white">
                <div className="flex items-center gap-2 mb-2">
                  <Plus className="h-6 w-6 text-green-600" />
                  <CardTitle className="text-green-700">Nueva Donación</CardTitle>
                </div>
                <CardDescription>Completa los datos de los alimentos que deseas donar</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="supermarketName">Nombre del Supermercado</Label>
                    <Input
                      id="supermarketName"
                      type="text"
                      placeholder="Ej: Supermercado Central"
                      value={supermarketName}
                      onChange={(e) => setSupermarketName(e?.target?.value ?? '')}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="foodType">Tipo de Alimento</Label>
                    <Input
                      id="foodType"
                      type="text"
                      placeholder="Ej: Frutas, Verduras, Pan, Lácteos..."
                      value={foodType}
                      onChange={(e) => setFoodType(e?.target?.value ?? '')}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="quantity">Cantidad</Label>
                    <Input
                      id="quantity"
                      type="text"
                      placeholder="Ej: 20 kg, 50 unidades, 10 cajas..."
                      value={quantity}
                      onChange={(e) => setQuantity(e?.target?.value ?? '')}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="expirationDate">Fecha de Vencimiento Aproximada</Label>
                    <Input
                      id="expirationDate"
                      type="text"
                      placeholder="Ej: 3 días, 1 semana, 15/12/2024..."
                      value={expirationDate}
                      onChange={(e) => setExpirationDate(e?.target?.value ?? '')}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="location">Ciudad o Ubicación</Label>
                    <Input
                      id="location"
                      type="text"
                      placeholder="Ej: Buenos Aires, CDMX, Madrid..."
                      value={location}
                      onChange={(e) => setLocation(e?.target?.value ?? '')}
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Publicando...' : 'Publicar Donación'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* Lista de Donaciones del Supermercado */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="shadow-lg border-blue-200">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-white">
                <CardTitle className="text-blue-700">Mis Donaciones</CardTitle>
                <CardDescription>
                  {supermarketName?.trim() ? `Donaciones de ${supermarketName}` : 'Ingresa el nombre del supermercado para ver tus donaciones'}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                {loading ? (
                  <div className="text-center py-8 text-gray-500">Cargando...</div>
                ) : donations?.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    {supermarketName?.trim() ? 'Aún no tienes donaciones publicadas' : 'Completa el formulario para crear tu primera donación'}
                  </div>
                ) : (
                  <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                    {donations?.map?.((donation, index) => (
                      <motion.div
                        key={donation?.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card className="hover:shadow-md transition-shadow border-l-4 border-l-green-400">
                          <CardContent className="pt-4">
                            <div className="flex justify-between items-start mb-3">
                              <h4 className="font-semibold text-lg text-gray-900">{donation?.foodType}</h4>
                              <Badge
                                variant={donation?.status === 'disponible' ? 'default' : 'secondary'}
                                className={donation?.status === 'disponible' ? 'bg-green-500' : 'bg-gray-400'}
                              >
                                {donation?.status === 'disponible' ? 'Disponible' : 'Reservada'}
                              </Badge>
                            </div>
                            <div className="space-y-2 text-sm text-gray-600">
                              <div className="flex items-center gap-2">
                                <Package className="h-4 w-4 text-gray-400" />
                                <span>Cantidad: {donation?.quantity}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4 text-gray-400" />
                                <span>Vence: {donation?.expirationDate}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-gray-400" />
                                <span>{donation?.location}</span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    )) ?? []}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
