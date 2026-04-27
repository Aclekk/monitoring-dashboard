import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'service/:id',
    loadComponent: () =>
      import('./features/service-detail/service-detail.component').then(m => m.ServiceDetailComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];