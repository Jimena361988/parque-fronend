import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ApiService {

  private url = environment.apiUrl;

  constructor(private http: HttpClient) {}

  login(data: any) {
    return this.http.post(`${this.url}/auth/login`, data);
  }

  // BENEFICIARIOS
  getBeneficiarios() {
    return this.http.get(`${this.url}/operador/beneficiarios`);
  }

  createBeneficiario(data: any) {
    return this.http.post(`${this.url}/operador/beneficiarios`, data);
  }

  // SERVICIOS
  getServicios() {
    return this.http.get(`${this.url}/servicios`);
  }

  createServicio(data: any) {
    return this.http.post(`${this.url}/servicios`, data);
  }
}