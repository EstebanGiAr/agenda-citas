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

const lista = document.querySelector<HTMLUListElement>('#lista-servicios')!;

const formatoPesos = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

const select = document.querySelector<HTMLSelectElement>('#servicio-cita')!;

const pintarOpcionesServicio = (opcionesAPintar: Servicio[]): void => {
  const invitacion = document.createElement('option');
  invitacion.value = '';
  invitacion.textContent = `Escoge un servicio`;
  select.replaceChildren(invitacion);

  for (const opcion of opcionesAPintar) {
    const option = document.createElement('option');
    option.value = String(opcion.id);
    option.textContent = `${opcion.nombre}`;
    select.append(option);
  }
};

pintarOpcionesServicio(servicios);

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
      pintarOpcionesServicio(servicios);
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
  pintarOpcionesServicio(servicios);

  formulario.reset();
  inputNombre.focus();
});
