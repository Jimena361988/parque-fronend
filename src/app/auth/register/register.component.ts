import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
// 🌟 CORRECCIÓN 1: Importamos el servicio correcto que maneja las dos URLs
import { BeneficiarioService } from '../../core/services/beneficiario.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.component.html'
})
export class RegisterBeneficiarioComponent {

  nombre = '';
  documento = '';
  edad = 0;
  genero = '';
  telefono = '';
  municipio = '';
  barrio = '';
  tipoPoblacion = '';
  servicioSolicitado = '';
  autorizacion = false;

  // 🌟 CORRECCIÓN 2: Inyectamos BeneficiarioService en lugar de ApiService
  constructor(
    private beneficiarioService: BeneficiarioService, 
    private router: Router
  ) {}

  registrar() {
    const payload = {
      nombre: this.nombre,
      documento: this.documento,
      edad: this.edad,
      genero: this.genero,
      telefono: this.telefono,
      municipio: this.municipio,
      barrio: this.barrio,
      tipoPoblacion: this.tipoPoblacion,
      servicioSolicitado: this.servicioSolicitado,
      autorizacionDatos: this.autorizacion
    };

    // 🌟 CORRECCIÓN 3: Llamamos al método .crear() que apunta a /auth/beneficiarios (Público)
    this.beneficiarioService.crear(payload).subscribe({
      next: () => {
        alert('Beneficiario registrado correctamente');
        // Te regresa automáticamente al listado
        this.router.navigate(['/beneficiarios']);
      },
      error: (err) => {
        console.error('Error al registrar desde el componente:', err);
        alert('No se pudo completar el registro. Verifica los datos en la consola.');
      }
    });
  }
}