const mongoose = require('mongoose');
const Business = require('../models/business');
require('dotenv').config();

const negocios = [
  {
    nombre: 'D.Web Soluciones',
    descripcion: 'Agencia especializada en desarrollo web, diseño UX/UI y soluciones digitales para empresas.',
    direccion: 'Calle 45 #23-10, Medellín',
    telefono: '3001234567',
    categoria: 'software',
    horario: 'Lunes a Viernes 8am - 6pm',
    fotos: ['https://placehold.co/600x400?text=DWeb']
  },
  {
    nombre: 'A.Hardware Store',
    descripcion: 'Tienda especializada en componentes de hardware, periféricos y accesorios para computadores.',
    direccion: 'Carrera 70 #12-34, Medellín',
    telefono: '3019876543',
    categoria: 'hardware',
    horario: 'Lunes a Sábado 9am - 7pm',
    fotos: ['https://placehold.co/600x400?text=Hardware']
  },
  {
    nombre: 'I.Software Factory',
    descripcion: 'Empresa de desarrollo de software a medida, aplicaciones móviles y sistemas empresariales.',
    direccion: 'Avenida El Poblado #1-50, Medellín',
    telefono: '3025551234',
    categoria: 'software',
    horario: 'Lunes a Viernes 8am - 5pm',
    fotos: ['https://placehold.co/600x400?text=Software']
  },
  {
    nombre: 'C.Electrónicos Plus',
    descripcion: 'Venta y reparación de equipos electrónicos, televisores, sonido y electrodomésticos.',
    direccion: 'Centro Comercial Santafé Local 320, Medellín',
    telefono: '3034445566',
    categoria: 'electronicos',
    horario: 'Lunes a Domingo 10am - 8pm',
    fotos: ['https://placehold.co/600x400?text=Electronicos']
  },
  {
    nombre: 'C.Electrónicos Móvil',
    descripcion: 'Especialistas en venta, reparación y accesorios para celulares y tabletas de todas las marcas.',
    direccion: 'Calle 80 #45-20, Medellín',
    telefono: '3043332211',
    categoria: 'celulares',
    horario: 'Lunes a Sábado 9am - 6pm',
    fotos: ['https://placehold.co/600x400?text=Celulares']
  }
];

const seedBusinesses = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Conectado a MongoDB');

    await Business.deleteMany();
    console.log('Negocios anteriores eliminados');

    await Business.insertMany(negocios);
    console.log('5 negocios insertados correctamente');

    mongoose.connection.close();
  } catch (error) {
    console.error('Error en el seed:', error);
    mongoose.connection.close();
  }
};

seedBusinesses();