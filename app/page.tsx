'use client';

import { motion } from 'framer-motion';
import { Store, Heart, Leaf } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Leaf className="h-8 w-8 text-green-600" />
            <h1 className="text-xl font-bold text-green-700">Enlace Cero Desperdicio</h1>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Conectamos <span className="text-green-600">excedentes</span> con <span className="text-blue-600">necesidades</span>
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Una plataforma digital que une supermercados con alimentos excedentes y organizaciones que ayudan a quienes más lo necesitan.
          </p>
        </motion.div>

        {/* Role Selection Cards */}
        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {/* Supermercado Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link href="/supermercado">
              <Card className="h-full hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 border-green-200 hover:border-green-400 cursor-pointer bg-gradient-to-br from-green-50 to-white">
                <CardHeader className="pb-4">
                  <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <Store className="h-10 w-10 text-green-600" />
                  </div>
                  <CardTitle className="text-2xl text-green-700">Soy Supermercado</CardTitle>
                  <CardDescription className="text-base">
                    Tengo alimentos excedentes que quiero donar
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-left space-y-2 text-sm text-gray-600 mb-6">
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-0.5">✓</span>
                      Publica tus donaciones disponibles
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-0.5">✓</span>
                      Reduce el desperdicio alimentario
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-0.5">✓</span>
                      Ayuda a tu comunidad
                    </li>
                  </ul>
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                    Entrar como Supermercado
                  </Button>
                </CardContent>
              </Card>
            </Link>
          </motion.div>

          {/* ONG Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Link href="/ong">
              <Card className="h-full hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 border-blue-200 hover:border-blue-400 cursor-pointer bg-gradient-to-br from-blue-50 to-white">
                <CardHeader className="pb-4">
                  <div className="mx-auto w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                    <Heart className="h-10 w-10 text-blue-600" />
                  </div>
                  <CardTitle className="text-2xl text-blue-700">Soy ONG/Receptor</CardTitle>
                  <CardDescription className="text-base">
                    Busco alimentos para ayudar a personas necesitadas
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-left space-y-2 text-sm text-gray-600 mb-6">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-0.5">✓</span>
                      Encuentra donaciones disponibles
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-0.5">✓</span>
                      Reserva los alimentos que necesitas
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600 mt-0.5">✓</span>
                      Ayuda a personas en situación vulnerable
                    </li>
                  </ul>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    Entrar como ONG/Receptor
                  </Button>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <Card className="bg-white/80 backdrop-blur border-green-200">
            <CardContent className="pt-6 text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">0%</div>
              <p className="text-sm text-gray-600">Desperdicio es nuestro objetivo</p>
            </CardContent>
          </Card>
          <Card className="bg-white/80 backdrop-blur border-blue-200">
            <CardContent className="pt-6 text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">100%</div>
              <p className="text-sm text-gray-600">Digital y accesible</p>
            </CardContent>
          </Card>
          <Card className="bg-white/80 backdrop-blur border-green-200">
            <CardContent className="pt-6 text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">Juntos</div>
              <p className="text-sm text-gray-600">Hacemos la diferencia</p>
            </CardContent>
          </Card>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white/50 backdrop-blur mt-20">
        <div className="max-w-6xl mx-auto px-4 py-8 text-center text-sm text-gray-600">
          <p>© 2024 Enlace Cero Desperdicio - Proyecto Escolar 3er Año Bachillerato</p>
          <p className="mt-2 text-xs text-gray-500">Tecnología para un mundo más sostenible</p>
        </div>
      </footer>
    </div>
  );
}
