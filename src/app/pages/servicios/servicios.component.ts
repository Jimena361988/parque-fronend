import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ServicioPrestadoService } from '../../core/services/servicio-prestado.service';
import { BeneficiarioService, Beneficiario } from '../../core/services/beneficiario.service';
import { Estudiante } from '../../core/models/estudiante.model';
import { EstudianteService } from '../../core/services/estudiante.service';

@Component({
  selector: 'app-registro-servicio',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registro-servicio.component.html',
})
export class RegistroServicioComponent implements OnInit {
  beneficiarioId: number | null = null;
  estudianteId: number | null = null;
  facultad: string = '';
  tipoServicio: string = '';
  descripcion: string = '';
  tiempoMinutos: number = 0;
  resultado: string = '';
  observaciones: string = '';

  listaBeneficiarios: Beneficiario[] = [];
  listaEstudiantes: Estudiante[] = [];
  facultades: string[] = ['Sistemas', 'Ciencias Contables', 'Medicina Veterinaria', 'Ciencias Administrativas', 'Derecho', 'Ciencias de la Salud'];
  resultados = [
    { label: 'Orientación', value: 'orientacion' },
    { label: 'Intervención', value: 'intervencion' },
    { label: 'Remisión', value: 'remision' }
  ];

  constructor(
    private servicioService: ServicioPrestadoService,
    private benService: BeneficiarioService,
    private estService: EstudianteService,
    public router: Router
  ) {}

  ngOnInit(): void {
    this.benService.listar().subscribe(data => this.listaBeneficiarios = data);
    this.estService.listar().subscribe((data: Estudiante[]) => this.listaEstudiantes = data);
  }

  guardarServicio(): void {
    if (!this.beneficiarioId || !this.estudianteId) {
      alert("Por favor seleccione un beneficiario y un estudiante.");
      return;
    }

    const payload = {
      beneficiarioId: Number(this.beneficiarioId),
      estudianteId: Number(this.estudianteId),
      profesorId: 1, 
      tipoServicio: this.tipoServicio,
      facultad: this.facultad,
      descripcion: this.descripcion,
      tiempoHorasEstimadas: Math.ceil(this.tiempoMinutos / 60),
      resultado: this.resultado,
      observaciones: this.observaciones
    };

    this.servicioService.crear(payload).subscribe({
      next: () => {
        alert('Registro exitoso');
        this.router.navigate(['/dashboard']);
      },
      error: (err) => console.error('Error al guardar:', err)
    });
  }
}