import type { Cita } from './tipos';

export const crearCita = (citas: Cita[], datos: Omit<Cita, 'id' | 'estado'>): Cita[] => {
  let idMayor = 0;
  for (const cita of citas) {
    if (cita.id > idMayor) {
      idMayor = cita.id;
    }
  }
  const idNuevo = idMayor + 1;
  const citaNueva: Cita = { id: idNuevo, ...datos, estado: 'pendiente' };

  return [...citas, citaNueva];
};
