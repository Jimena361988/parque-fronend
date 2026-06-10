export interface User {
  id?: number;
  nombre: string;
  email: string;
  rol: 'ADMINISTRADOR' | 'PROFESOR' | 'ESTUDIANTE';
}