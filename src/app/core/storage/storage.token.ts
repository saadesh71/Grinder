import { inject, InjectionToken, type Provider } from '@angular/core';

import { LocalStorageAdapter } from './local-storage.adapter';
import type { StoragePort } from './storage.port';
import { SupabaseStorageAdapter } from './supabase-storage.adapter';
import { Supabase } from '../supabase.client';

/**
 * The one place that decides where data lives: Supabase when the build has
 * credentials, the browser otherwise. Nothing that injects STORAGE changes.
 */
export const STORAGE = new InjectionToken<StoragePort>('StoragePort');

export function provideStorage(): Provider[] {
  return [
    LocalStorageAdapter,
    SupabaseStorageAdapter,
    {
      provide: STORAGE,
      useFactory: (): StoragePort =>
        inject(Supabase).enabled ? inject(SupabaseStorageAdapter) : inject(LocalStorageAdapter),
    },
  ];
}

/** Forces the local adapter — used by tests and by the data-import flow. */
export function provideLocalStorageOnly(): Provider[] {
  return [LocalStorageAdapter, { provide: STORAGE, useExisting: LocalStorageAdapter }];
}
