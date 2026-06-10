import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Estudiante } from '../models/estudiante.model'; // Asegúrate de ajustar esta ruta

@Injectable({
  providedIn: 'root'
})
export class EstudianteService {
  private url = 'http://localhost:8080/estudiantes'; // Ajusta si la ruta de tu API es distinta

  constructor(private http: HttpClient) {}

  listar(): Observable<Estudiante[]> {
    return this.http.get<Estudiante[]>(this.url);
  }

  registrar(estudiante: any): Observable<any> {
  return this.http.post(this.url, estudiante);
}
}