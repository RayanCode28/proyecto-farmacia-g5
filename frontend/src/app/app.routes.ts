import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Dashboard } from './pages/dashboard/dashboard';
import { Productos } from './pages/productos/productos';
import { Ordenes } from './pages/ordenes/ordenes';
import { Proveedores } from './pages/proveedores/proveedores';
import { Usuarios } from './pages/usuarios/usuarios';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'registro', component: Register },
  {
    path: '',
    canActivateChild: [authGuard],
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'productos', component: Productos },
      { path: 'ordenes', component: Ordenes },
      { path: 'proveedores', component: Proveedores },
      { path: 'usuarios', component: Usuarios }
    ]
  },
  { path: '**', redirectTo: '' }
];