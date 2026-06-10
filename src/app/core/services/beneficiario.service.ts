import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Beneficiario {
  id?: number;
  nombre: string;
  documento: string;
  edad: number;
  municipio: string;
  tipoPoblacion: string;
}

@Injectable({
  providedIn: 'root'
})
export class BeneficiarioService {

  // 🔐 1. URL Privada: Para el listado y eliminación del Admin/Operador (Requiere Token)
  private urlAdmin = environment.apiUrl + '/operador/beneficiarios';

  private urlPublica = environment.apiUrl + '/auth/beneficiarios';

  constructor(private http: HttpClient) {}

  listar(): Observable<Beneficiario[]> {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null; 
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    
    return this.http.get<Beneficiario[]>(this.urlAdmin, { headers });
  }

  crear(payload: Beneficiario): Observable<Beneficiario> {
    return this.http.post<Beneficiario>(this.urlPublica, payload);
  }

  eliminar(id: number): Observable<any> {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.delete<any>(`${this.urlAdmin}/${id}`, { headers });
  }
}