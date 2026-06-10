
import { LoginComponent } from './auth/login/login.component';
import { AuthGuard } from './core/guards/auth.guard';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { HomeComponent } from './pages/home/home.component';
import { ProgramsComponent } from './pages/programs/programs.component';
import { RegisterBeneficiarioComponent } from './auth/register/register.component';

import { BeneficiariosComponent } from './pages/beneficiarios/beneficiarios.component';
import { Routes } from '@angular/router';
import { RegistroServicioComponent } from './pages/servicios/servicios.component';
import { RoleGuard } from './core/guards/role.guard';
import { EstudiantesListComponent } from './pages/estudiantes/estudiantes-list.component';
import { EstudianteRegistroComponent } from './pages/estudiantes/estudiante-registro.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterBeneficiarioComponent },
  { path: 'programs', component: ProgramsComponent },


  {path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard]},
  
  // Agrupamos las rutas protegidas para mayor orden
  {
    path: 'beneficiarios',
    component: BeneficiariosComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ADMINISTRADOR', 'PROFESOR'] } 
  },
  {
    path: 'registro-servicio',
    component: RegistroServicioComponent,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ESTUDIANTE', 'PROFESOR'] } 
  },
  {
    path: 'estudiantes',
    component: EstudiantesListComponent,
      canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ADMINISTRADOR', 'PROFESOR'] }
  },
  { path: 'registrar-estudiante', component: EstudianteRegistroComponent },
  { path: '**', redirectTo: '' }
];