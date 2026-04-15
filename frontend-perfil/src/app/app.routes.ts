import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { PerfilComponent } from './pages/perfil/perfil';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'perfil', component: PerfilComponent }
];