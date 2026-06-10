import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

export interface DashboardStats {
  totalServicios: number;
  totalBeneficiarios: number;
  porFacultad: [string, number][]; 
  porResultado: { [key: string]: number }; // Formato: {"orientacion": 10, "intervencion": 5}
  porMunicipio: [string, number][]; // Formato: ["Medellín", 6]
  totalRecursos: number;
}

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private url = `${environment.apiUrl}/servicios/dashboard-stats`;

  constructor(private http: HttpClient) {}

  getIndicadores(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(this.url);
  }
}