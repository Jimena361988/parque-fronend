import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, RouterLink } from "@angular/router"; // Importamos RouterLink
import { Observable } from "rxjs";
import { EstudianteService } from "../../core/services/estudiante.service";

@Component({
  selector: 'app-estudiantes-list',
  standalone: true,
  imports: [CommonModule, RouterLink], // RouterLink debe estar aquí
  templateUrl: './estudiantes-list.component.html' 
})
export class EstudiantesListComponent implements OnInit {
  estudiantes$!: Observable<any[]>;

  constructor(private estService: EstudianteService, private router: Router) {}

  ngOnInit(): void {
    this.estudiantes$ = this.estService.listar();
  }

  irARegistro(): void {
    this.router.navigate(['/registrar-estudiante']);
  }
}