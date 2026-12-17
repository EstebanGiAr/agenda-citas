import './style.css';
import type { Servicio, Cita } from './tipos.ts';
import { agregarServicio, eliminarServicio } from './servicios.ts';
import { crearCita, eliminarCita } from './citas.ts';

let servicios: Servicio[] = [
  {
    id: 1,
    nombre: 'Corte de cabello',
    duracion: 30,
    precio: 25000,
  },
];

let citas: Cita[] = [
  {
    id: 1231,
    cliente: 'Esteban',
    celular: '42323532',
    servicioId: 1,
    fecha: '2026-12-23',
    hora: '13:00',
    estado: 'confirmada',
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
      pintarCitas(citas);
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

const formularioCita = document.querySelector<HTMLFormElement>('#form-cita')!;
const inputCliente = document.getElementById('cliente-cita')!;
const listaCitas = document.querySelector<HTMLUListElement>('#lista-citas')!;

const pintarCitas = (CitasAPintar: Cita[]): void => {
  listaCitas.replaceChildren(); //Vacía el estante antes de volver a llenarlo

  for (const cita of CitasAPintar) {
    const li = document.createElement('li');
    const servicio = servicios.find((servicio) => servicio.id === cita.servicioId);
    const nombreServicio = servicio?.nombre ?? 'Servicio eliminado';
    li.textContent = `${cita.cliente} - ${cita.celular} - ${nombreServicio} - ${cita.fecha} - ${cita.hora} - ${cita.estado}`;

    const boton = document.createElement('button');
    boton.type = 'button';
    boton.textContent = 'Eliminar Cita';
    boton.setAttribute('aria-label', `Eliminar ${cita.cliente}`);

    boton.addEventListener('click', () => {
      citas = eliminarCita(citas, cita.id);
      pintarCitas(citas);
    });
    li.append(boton);
    listaCitas.append(li);
  }
};

pintarCitas(citas);

formularioCita.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const datosForm = new FormData(formularioCita);

  const datos = {
    cliente: String(datosForm.get('cliente')),
    celular: String(datosForm.get('celular')),
    servicioId: Number(datosForm.get('servicioId')),
    fecha: String(datosForm.get('fecha')),
    hora: String(datosForm.get('hora')),
  };

  citas = crearCita(citas, datos);
  pintarCitas(citas);

  formularioCita.reset();
  inputCliente.focus();
});
