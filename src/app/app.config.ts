import { Routes, provideRouter } from '@angular/router';
import { permissionGuard } from './core/guards/permission.guard';
import { adminGuard } from './core/guards/admin.guard';

export const appRoutes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent) },
  { path: 'home', loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)},
  // film-details can be accessed publicly with an ID param (e.g., /film-details/3)
  // or requires authentication when accessed without an ID
  { path: 'film-details/:id', loadComponent: () => import('./pages/film-details/film-details.component').then(m => m.FilmDetailsComponent) },
  { path: 'film-details', loadComponent: () => import('./pages/film-details/film-details.component').then(m => m.FilmDetailsComponent), canActivate: [permissionGuard('film-details')] },
  { path: 'script-details', loadComponent: () => import('./pages/script-details/script-details.component').then(m => m.ScriptDetailsComponent), canActivate: [permissionGuard('script-details')] },
  { path: 'proposed-projects', loadComponent: () => import('./pages/proposed-projects/proposed-projects.component').then(m => m.ProposedProjectsComponent), canActivate: [adminGuard] },
  { path: 'admin', loadComponent: () => import('./pages/admin/admin.component').then(m => m.AdminComponent), canActivate: [adminGuard] },
  { path: 'vision', loadComponent: () => import('./pages/vision/vision.component').then(m => m.VisionComponent) },
  { path: 'services', loadComponent: () => import('./pages/services/services.component').then(m => m.ServicesComponent) },
  { path: 'about-us', loadComponent: () => import('./pages/about-us/about-us.component').then(m => m.AboutUsComponent) },
  { path: 'contact-us', loadComponent: () => import('./pages/contact-us/contact-us.component').then(m => m.ContactUsComponent) },
  { path: '**', redirectTo: '/login' }
];

export const appRouterProvider = provideRouter(appRoutes);
