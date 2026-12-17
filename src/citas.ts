import type { Cita } from './tipos';
import { siguienteId } from './utilidades.ts';

export const crearCita = (citas: Cita[], datos: Omit<Cita, 'id' | 'estado'>): Cita[] => {
  const idNuevo = siguienteId(citas);
  const citaNueva: Cita = { id: idNuevo, ...datos, estado: 'pendiente' };

  return [...citas, citaNueva];
};
