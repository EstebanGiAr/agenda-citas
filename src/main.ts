import './style.css';
import { type Servicio } from './tipos';
import { agregarServicio } from './servicios';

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

const pintarServicios = (servicios: Servicio[]): void => {
  lista.replaceChildren(); //Vacía el estante antes de volver a llenarlo

  for (const servicio of servicios) {
    const li = document.createElement('li');
    li.textContent = `${servicio.nombre} - ${servicio.duracion} min - ${formatoPesos.format(servicio.precio)} COP`;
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
