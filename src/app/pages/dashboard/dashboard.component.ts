import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DashboardService, DashboardStats } from '../../core/services/dashboard.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  stats: DashboardStats = {
    totalServicios: 0,
    totalBeneficiarios: 0,
    porFacultad: [],
    porMunicipio: [],
    totalRecursos: 0,
    porResultado: {}
  };
  cargando = true;

  constructor(
    private dashboardService: DashboardService,
    private cdr: ChangeDetectorRef // 👈 Fuerza la actualización del DOM
  ) {}

  ngOnInit(): void {
    this.cargarDatosDashboard();
  }

  cargarDatosDashboard(): void {
    this.cargando = true;
    this.dashboardService.getIndicadores().subscribe({
      next: (data) => {
        this.stats = data;
        this.cargando = false;
        this.cdr.detectChanges(); // 👈 Indica a Angular que repinte la vista ahora mismo
      },
      error: (err) => {
        console.error('Error al cargar métricas:', err);
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }

  // Helper para obtener el municipio con más actividad (Inteligencia de Datos)
  get municipioTop(): string {
    if (!this.stats.porMunicipio || this.stats.porMunicipio.length === 0) return 'N/A';
    const top = [...this.stats.porMunicipio].sort((a, b) => b[1] - a[1]);
    return `${top[0][0]} (${top[0][1]} atenciones)`;
  }

  calcularPorcentaje(cantidad: number): number {
    return this.stats.totalServicios > 0 ? Math.round((cantidad / this.stats.totalServicios) * 100) : 0;
  }
}