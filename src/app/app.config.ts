import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideAppInitializer,
  inject,
} from '@angular/core';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';

import { routes } from './app.routes';
import { ProgressStore } from './core/state/progress.store';
import { provideStorage } from './core/storage/storage.token';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'top' }),
    ),
    provideStorage(),
    // Seed and load the active plan before the first route renders, so pages
    // never have to guard against an empty store.
    provideAppInitializer(() => inject(ProgressStore).load()),
  ],
};
