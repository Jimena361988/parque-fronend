import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject, Observable } from 'rxjs';

export interface UserState {
  email: string;
  role: 'ADMINISTRADOR' | 'PROFESOR' | 'ESTUDIANTE';
  nombre?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUserSubject = new BehaviorSubject<UserState | null>(null);
  public currentUser$: Observable<UserState | null> = this.currentUserSubject.asObservable();

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      this.checkTokenAndInitialize();
    }
  }

  private checkTokenAndInitialize(): void {
    const token = this.getToken();
    if (token) {
      try {
        const payload = this.decodeJwt(token);
        this.currentUserSubject.next({
          email: payload.sub || payload.email,
          // Limpiamos el rol por si el backend envía el prefijo ROLE_
          role: payload.role.replace('ROLE_', ''),
          nombre: payload.nombre || 'Usuario'
        });
      } catch (e) {
        console.error('Token corrupto o inválido al inicializar:', e);
        this.logout(); 
      }
    }
  }

  setUserSession(token: string): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('token', token);
    }

    try {
      const payload = this.decodeJwt(token);
      this.currentUserSubject.next({
        email: payload.sub || payload.email,
        role: payload.role.replace('ROLE_', ''),
        nombre: payload.nombre || 'Usuario'
      });
    } catch (e) {
      console.error('Error al decodificar el token durante el login:', e);
    }
  }

  private decodeJwt(token: string): any {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      throw new Error('Formato de token JWT inválido');
    }
  }

  getToken(): string | null {
    if (!isPlatformBrowser(this.platformId) || typeof window === 'undefined' || !window.localStorage) {
      return null;
    }
    return localStorage.getItem('token');
  }

  getRole(): string | null {
    const user = this.currentUserSubject.value;
    return user ? user.role : null;
  }

  logout(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem('token');
    }
    this.currentUserSubject.next(null);
  }

  getUsuarioId(): number | null {
  const token = this.getToken();
  if (token) {
    try {
      const payload = this.decodeJwt(token);
      return payload.id || null; 
    } catch (e) {
      return null;
    }
  }
  return null;
}
}