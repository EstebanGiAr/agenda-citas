import type { Servicio } from './tipos';

export const agregarServicio = (servicios: Servicio[], datos: Omit<Servicio, 'id'>): Servicio[] => {
  let idMayor = 0;
  for (const servicio of servicios) {
    if (servicio.id > idMayor) {
      idMayor = servicio.id;
    }
  }
  const idNuevo = idMayor + 1;

  const servicioNuevo: Servicio = { id: idNuevo, ...datos };

  return [...servicios, servicioNuevo];
};

export const eliminarServicio = (servicios: Servicio[], id: number): Servicio[] => {
  return servicios.filter((servicio) => servicio.id !== id);
};
