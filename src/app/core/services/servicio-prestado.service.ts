import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ServicioPrestadoService {
  private url = `${environment.apiUrl}/servicios`;

  constructor(private http: HttpClient) {}

  // Ajuste: Retorna HttpHeaders solo si el token existe
  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    let headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  }

  crear(payload: any): Observable<any> {
    return this.http.post(this.url, payload, { headers: this.getHeaders() });
  }

  obtenerEstadisticas(): Observable<any> {
    return this.http.get(`${this.url}/dashboard-stats`, { headers: this.getHeaders() });
  }
}