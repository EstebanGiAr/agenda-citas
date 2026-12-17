import type { Cita } from './tipos';
import { siguienteId } from './utilidades.ts';

// const datosMascota = { nombre: 'Luna', especie: 'gata' };
// // 1. Crea `mascota` con id: 3 + los datos
// const mascota = { id: 3, ...datosMascota };
// console.log(mascota);

// const producto = { id: 1, nombre: 'Café', precio: 8000 };
// // 2. Crea `productoCaro`: copia de producto, pero con precio 12000
// const productoCaro = { ...producto, precio: 12000 };
// console.log(productoCaro);

// const cita = { id: 5, cliente: 'Luis', estado: 'pendiente' };
// // 3. Crea `citaConfirmada`: copia de cita, pero con estado 'confirmada'
// const citaConfirmada = { ...cita, estado: 'confirmada' };
// console.log(citaConfirmada);

// const mascotas = [{ id: 1, nombre: 'Max', especie: 'perro' }];
// // 4. Crea `todasLasMascotas`: una libreta nueva con lo de `mascotas` + la `mascota` del ejercicio 1
// const todasLasMascotas = [...mascotas, mascota];
// console.log(todasLasMascotas);

// const precios = [8000, 25000, 15000, 50000];
// const preciosMenores = precios.filter((n) => n < 20000);
// console.log(preciosMenores);

// const nombres = ['Ana', 'Luis', 'Ana María', 'Pedro'];
// const menosLuis = nombres.filter((nombre) => nombre !== 'Luis');
// console.log(menosLuis);

// const clientes = [
//   { id: 1, nombre: 'Ana' },
//   { id: 2, nombre: 'Luis' },
//   { id: 3, nombre: 'Pedro' },
// ];
// const todosMenosDos = clientes.filter((cliente) => cliente.id !== 2);
// console.log(todosMenosDos);

// const cita: Cita = {
//   id: 1231,
//   cliente: 'Esteban',
//   celular: '42323532',
//   servicioId: 2,
//   fecha: '2026-12-23',
//   hora: '13:00',
//   estado: 'confirmada',
// };

console.log(siguienteId([{ id: 1 }, { id: 5 }, { id: 3 }])); // 6
console.log(siguienteId([])); // 1
console.log(siguienteId([{ id: 2, nombre: 'Barba' }])); // 3 → sirve aunque tenga más cosas

siguienteId([{ nombre: 'Sin id' }]); // ❌ TypeScript tiene que quejarse
siguienteId([1, 2, 3]); // ❌ también: son números, no objetos con id
