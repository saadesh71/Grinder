import { Service } from '@angular/core';
import type { SupabaseClient } from '@supabase/supabase-js';

import { environment } from '../../environments/environment';

/**
 * Holds the Supabase client, or null when the app was built without
 * credentials. Null means local-only mode: localStorage adapter, no auth.
 *
 * supabase-js is imported dynamically so it lands in its own chunk. A build
 * with no credentials never requests it — that is ~225 kB the local-only mode
 * has no use for. A cloud build fetches it once during bootstrap.
 */
@Service()
export class Supabase {
  readonly enabled = environment.useSupabase;

  private instance: SupabaseClient | null = null;

  get client(): SupabaseClient | null {
    return this.instance;
  }

  /** Must be awaited before anything calls require(). Runs at bootstrap. */
  async init(): Promise<void> {
    if (!this.enabled || this.instance) return;

    const { createClient } = await import('@supabase/supabase-js');
    this.instance = createClient(environment.supabaseUrl, environment.supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
  }

  /** Throws rather than returning null, for code paths that require Supabase. */
  require(): SupabaseClient {
    if (!this.instance) {
      throw new Error('Supabase is not configured or not initialised for this build.');
    }
    return this.instance;
  }
}
