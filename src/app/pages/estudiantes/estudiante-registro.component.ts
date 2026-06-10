import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EstudianteService } from '../../core/services/estudiante.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-estudiante-registro',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './estudiante-registro.component.html'
})
export class EstudianteRegistroComponent {
  estudiante = { nombre: '', email: '', password: '', programa: '', horas: 0 };

  constructor(private estService: EstudianteService, private router: Router) {}

  guardarEstudiante() {
    this.estService.registrar(this.estudiante).subscribe({
      next: () => {
        alert('Estudiante registrado correctamente');
        this.router.navigate(['/estudiantes']);
      },
      error: (err) => alert('Error al registrar: ' + err.message)
    });
  }
}