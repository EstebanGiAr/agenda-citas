import './style.css';
import { type Servicio } from './tipos';
import { agregarServicio } from './servicios'

const servicios: Servicio[] = [
  {
    id: 1,
    nombre: 'Corte de cabello',
    duracion: 30,
    precio: 25000,
  }
];

const nuevaLista = agregarServicio(servicios, { nombre: 'Barba', duracion: 20, precio: 15000 });

console.log(servicios.length);          // esperado: 1
console.log(nuevaLista.length);         // esperado: 2
console.log(nuevaLista[1].id);          // esperado: 2
console.log(servicios === nuevaLista);  // esperado: false

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `<h1>Agenda de citas</h1>`;