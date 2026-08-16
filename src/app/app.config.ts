import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideAppInitializer,
  inject,
} from '@angular/core';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';

import { routes } from './app.routes';
import { Auth } from './core/auth/auth.service';
import { ProgressStore } from './core/state/progress.store';
import { provideStorage } from './core/storage/storage.token';
import { Supabase } from './core/supabase.client';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'top' }),
    ),
    provideStorage(),
    provideAppInitializer(async () => {
      // Order matters: the client has to exist before auth can read a
      // session, and the guard and storage both depend on knowing whether
      // anyone is signed in.
      const supabase = inject(Supabase);
      const auth = inject(Auth);
      const progress = inject(ProgressStore);

      await supabase.init();
      await auth.init();
      if (auth.signedIn()) {
        await progress.load();
      }
    }),
  ],
};
