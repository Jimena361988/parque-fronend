import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const role = this.auth.getRole();
    
    // 1. Acceso total para Administradores
    if (role === 'ADMINISTRADOR') {
      return true;
    }

    // 2. Validación estándar para otros roles
    const allowedRoles = route.data['roles'] as Array<string>;
    
    if (role && allowedRoles && allowedRoles.includes(role)) {
      return true;
    }

    // 3. Si no es admin y no está permitido, al login
    this.router.navigate(['/login']); 
    return false;
  }
}