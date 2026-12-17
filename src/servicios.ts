import type { Servicio } from './tipos';
import { siguienteId } from './utilidades.ts';

export const agregarServicio = (servicios: Servicio[], datos: Omit<Servicio, 'id'>): Servicio[] => {
  const idNuevo = siguienteId(servicios);

  const servicioNuevo: Servicio = { id: idNuevo, ...datos };

  return [...servicios, servicioNuevo];
};

export const eliminarServicio = (servicios: Servicio[], id: number): Servicio[] => {
  return servicios.filter((servicio) => servicio.id !== id);
};
