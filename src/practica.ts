const datosMascota = { nombre: 'Luna', especie: 'gata' };
// 1. Crea `mascota` con id: 3 + los datos
const mascota = { id: 3, ...datosMascota };
console.log(mascota);

const producto = { id: 1, nombre: 'Café', precio: 8000 };
// 2. Crea `productoCaro`: copia de producto, pero con precio 12000
const alReves = { precio: 12000, ...producto };
console.log(alReves);
const productoCaro = { ...producto, precio: 12000 };
console.log(productoCaro);

const cita = { id: 5, cliente: 'Luis', estado: 'pendiente' };
// 3. Crea `citaConfirmada`: copia de cita, pero con estado 'confirmada'
const citaConfirmada = { ...cita, estado: 'confirmada' };
console.log(citaConfirmada);

const mascotas = [{ id: 1, nombre: 'Max', especie: 'perro' }];
// 4. Crea `todasLasMascotas`: una libreta nueva con lo de `mascotas` + la `mascota` del ejercicio 1
const todasLasMascotas = [...mascotas, mascota];
console.log(todasLasMascotas);
