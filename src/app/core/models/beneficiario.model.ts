export interface Beneficiario {
  id?: number;
  nombre: string;
  documento: string;
  edad: number;
  genero: string;
  telefono: string;
  municipio: string;
  barrio: string;
  tipoPoblacion: string;
  autorizacionDatos: boolean;
}