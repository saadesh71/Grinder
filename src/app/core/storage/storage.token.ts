import { InjectionToken, type Provider } from '@angular/core';

import { LocalStorageAdapter } from './local-storage.adapter';
import type { StoragePort } from './storage.port';

/**
 * The one place that decides where data lives. Phase 4 swaps the factory for
 * the Supabase adapter; nothing that injects STORAGE has to change.
 */
export const STORAGE = new InjectionToken<StoragePort>('StoragePort');

export function provideStorage(): Provider[] {
  return [LocalStorageAdapter, { provide: STORAGE, useExisting: LocalStorageAdapter }];
}
