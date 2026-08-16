import { Routes } from '@angular/router';

/**
 * Every page is lazily loaded. The rotation and coach pages in particular
 * carry data and streaming logic that the dashboard should not pay for.
 */
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'dashboard',
    title: 'Dashboard · Grinder',
    loadComponent: () => import('./pages/dashboard/dashboard').then((m) => m.Dashboard),
  },
  {
    path: 'rotation',
    title: 'Rotation · Grinder',
    loadComponent: () => import('./pages/rotation/rotation').then((m) => m.Rotation),
  },
  {
    path: 'completed',
    title: 'Completed · Grinder',
    loadComponent: () => import('./pages/completed/completed').then((m) => m.Completed),
  },
  {
    path: 'coach',
    title: 'Coach · Grinder',
    loadComponent: () => import('./pages/coach/coach').then((m) => m.Coach),
  },
  {
    path: 'behavioral',
    title: 'STAR stories · Grinder',
    loadComponent: () => import('./pages/behavioral/behavioral').then((m) => m.Behavioral),
  },
  {
    path: 'settings',
    title: 'Settings · Grinder',
    loadComponent: () => import('./pages/settings/settings').then((m) => m.Settings),
  },
  { path: '**', redirectTo: 'dashboard' },
];
