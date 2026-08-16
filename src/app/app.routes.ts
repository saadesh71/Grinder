import { Routes } from '@angular/router';

import { authGuard, guestGuard } from './core/auth/auth.guard';

/**
 * Every page is lazily loaded and behind authGuard. In local-only builds
 * (no Supabase credentials) the guard always passes, so the app runs
 * unauthenticated against localStorage.
 */
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'login',
    title: 'Sign in · Grinder',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/login/login').then((m) => m.Login),
  },
  {
    path: 'dashboard',
    title: 'Dashboard · Grinder',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/dashboard/dashboard').then((m) => m.Dashboard),
  },
  {
    path: 'rotation',
    title: 'Rotation · Grinder',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/rotation/rotation').then((m) => m.Rotation),
  },
  {
    path: 'completed',
    title: 'Completed · Grinder',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/completed/completed').then((m) => m.Completed),
  },
  {
    path: 'coach',
    title: 'Coach · Grinder',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/coach/coach').then((m) => m.Coach),
  },
  {
    path: 'behavioral',
    title: 'STAR stories · Grinder',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/behavioral/behavioral').then((m) => m.Behavioral),
  },
  {
    path: 'settings',
    title: 'Settings · Grinder',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/settings/settings').then((m) => m.Settings),
  },
  { path: '**', redirectTo: 'dashboard' },
];
