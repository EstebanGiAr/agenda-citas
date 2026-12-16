import './style.css';
import { type Servicio } from './tipos';
import { agregarServicio, eliminarServicio } from './servicios';

let servicios: Servicio[] = [
  {
    id: 1,
    nombre: 'Corte de cabello',
    duracion: 30,
    precio: 25000,
  },
];

const prueba = [
  { id: 1, nombre: 'Corte', duracion: 30, precio: 25000 },
  { id: 2, nombre: 'Barba', duracion: 20, precio: 15000 },
  { id: 3, nombre: 'Cejas', duracion: 20, precio: 10000 },
];

const lista = document.querySelector<HTMLUListElement>('#lista-servicios')!;

const formatoPesos = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

const pintarServicios = (serviciosAPintar: Servicio[]): void => {
  lista.replaceChildren(); //Vacía el estante antes de volver a llenarlo

  for (const servicio of serviciosAPintar) {
    const li = document.createElement('li');
    li.textContent = `${servicio.nombre} - ${servicio.duracion} min - ${formatoPesos.format(servicio.precio)} COP`;

    const boton = document.createElement('button');
    boton.type = 'button';
    boton.textContent = 'Eliminar Servicio';
    boton.setAttribute('aria-label', `Eliminar ${servicio.nombre}`);

    boton.addEventListener('click', () => {
      servicios = eliminarServicio(servicios, servicio.id);
      pintarServicios(servicios);
    });
    li.append(boton);
    lista.append(li);
  }
};

pintarServicios(servicios);

const formulario = document.querySelector<HTMLFormElement>('#form-servicio')!;
const inputNombre = document.getElementById('nombre-servicio')!;

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const datosForm = new FormData(formulario);

  const datos = {
    nombre: String(datosForm.get('nombre')),
    duracion: Number(datosForm.get('duracion')),
    precio: Number(datosForm.get('precio')),
  };

  servicios = agregarServicio(servicios, datos);
  pintarServicios(servicios);

  formulario.reset();

  inputNombre.focus();
});

const sinBarba = eliminarServicio(prueba, 2);
console.log(sinBarba.length); // esperado: 1
console.log(sinBarba[0].nombre); // esperado: 'Corte'
