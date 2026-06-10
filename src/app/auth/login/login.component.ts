import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html'})
export class LoginComponent {

  email = '';
  password = '';

  constructor(
    private api: ApiService, 
    private router: Router,
    private authService: AuthService 
  ) {}

  login() {
    this.api.login({
      email: this.email,
      password: this.password
    }).subscribe({
      next: (res: any) => {
        if (res && res.token) {
          // Guardamos el token y actualizamos el BehaviorSubject de forma segura
          this.authService.setUserSession(res.token);
          
          // 🌟 Redirige directamente a la tabla de beneficiarios para validar el flujo
          this.router.navigate(['/beneficiarios']); 
        }
      },
      error: (err) => {
        console.error('Error en las credenciales de login:', err);
        alert('Credenciales incorrectas. Inténtalo de nuevo.');
      }
    });
  }
}