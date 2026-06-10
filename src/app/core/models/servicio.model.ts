// Actualiza tu modelo Servicio en modelos.ts
export interface Servicio {
  id?: number;
  beneficiarioId: number;
  estudianteId?: number; // Nuevo
  profesorId?: number;   // Nuevo
  tipoServicio: string;
  facultad: string;
  descripcion: string;
  tiempoHorasEstimadas: number; // Renombrado según tu SQL
  resultado: string;
  observaciones: string;
  fecha?: string;
}