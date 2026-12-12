import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Servicios } from './pages/servicios/servicios';
import { Login } from './pages/login/login';
import { Perfil } from './pages/perfil/perfil';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: 'inicio', component: Inicio },
  { path: 'servicios', component: Servicios },
  { path: 'login', component: Login },
  { path: 'perfil', component: Perfil },
  { path: '**', redirectTo: 'inicio' }
];