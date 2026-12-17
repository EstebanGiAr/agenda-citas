export interface Servicio {
  id: number;
  nombre: string;
  duracion: number;
  precio: number;
}

export type EstadoCita = 'confirmada' | 'cancelada' | 'pendiente';

export interface Cita {
  id: number;
  cliente: string;
  celular: string;
  servicioId: number;
  fecha: string;
  hora: string;
  estado: EstadoCita;
}
