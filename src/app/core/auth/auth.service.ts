import { computed, inject, signal, Service } from '@angular/core';
import type { Session } from '@supabase/supabase-js';

import { Supabase } from '../supabase.client';

@Service()
export class Auth {
  private readonly supabase = inject(Supabase);
  private readonly sessionSignal = signal<Session | null>(null);
  private readonly readySignal = signal(false);

  readonly session = this.sessionSignal.asReadonly();
  readonly ready = this.readySignal.asReadonly();
  readonly user = computed(() => this.sessionSignal()?.user ?? null);
  readonly email = computed(() => this.user()?.email ?? null);

  /** In local-only builds there is nothing to sign in to, so treat as allowed. */
  readonly signedIn = computed(() => !this.supabase.enabled || this.sessionSignal() !== null);

  /** Restores any persisted session. Called once at bootstrap. */
  async init(): Promise<void> {
    const client = this.supabase.client;
    if (!client) {
      this.readySignal.set(true);
      return;
    }

    const { data } = await client.auth.getSession();
    this.sessionSignal.set(data.session);
    client.auth.onAuthStateChange((_event, session) => this.sessionSignal.set(session));
    this.readySignal.set(true);
  }

  async signIn(email: string, password: string): Promise<void> {
    const { data, error } = await this.supabase
      .require()
      .auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);
    this.sessionSignal.set(data.session);
  }

  async signOut(): Promise<void> {
    await this.supabase.client?.auth.signOut();
    this.sessionSignal.set(null);
  }

  /** Bearer token for calls to our own /api/coach function. */
  async accessToken(): Promise<string | null> {
    const client = this.supabase.client;
    if (!client) return null;
    const { data } = await client.auth.getSession();
    return data.session?.access_token ?? null;
  }
}
