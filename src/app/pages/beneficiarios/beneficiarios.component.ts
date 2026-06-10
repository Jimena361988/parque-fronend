import { Component, OnInit, Inject, PLATFORM_ID, ChangeDetectorRef } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BeneficiarioService, Beneficiario } from '../../core/services/beneficiario.service';

@Component({
  selector: 'app-beneficiarios',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './beneficiarios.component.html'
})
export class BeneficiariosComponent implements OnInit {
  
  listaBeneficiarios: Beneficiario[] = [];

  constructor(
    private service: BeneficiarioService,
    @Inject(PLATFORM_ID) private platformId: Object,
    private cdr: ChangeDetectorRef // 👈 Inyectamos el detector de cambios
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.cargarBeneficiarios();
    }
  }

  cargarBeneficiarios(): void {
    this.service.listar().subscribe({
      next: (data: Beneficiario[]) => {
        this.listaBeneficiarios = [...data];
        // 🌟 Forzamos la actualización de la vista inmediatamente
        this.cdr.detectChanges(); 
      },
      error: (err) => {
        console.error('Error al conectar con la API:', err);
        if (err.status === 403) {
          alert('Tu sesión ha expirado.');
        }
      }
    });
  }

  eliminar(id?: number): void {
    if (!id) return;
    
    if (confirm('¿Estás seguro de que deseas eliminar este registro?')) {
      this.service.eliminar(id).subscribe({
        next: () => {
          // Eliminamos del array local para actualizar la vista instantáneamente
          this.listaBeneficiarios = this.listaBeneficiarios.filter(b => b.id !== id);
          // Forzamos la detección de cambios
          this.cdr.detectChanges();
          alert('Registro eliminado correctamente');
        },
        error: (err) => {
          console.error(err);
          alert('No se pudo eliminar el registro.');
        }
      });
    }
  }
}