import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { ClienteFormComponent } from './cliente-form/cliente-form';
import { DashboardComponent } from './components/dashboard/dashboard'; // <--- IMPORTANTE: Agregué esta línea

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent }, 
  { path: 'formulario', component: ClienteFormComponent }, 
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' }
];