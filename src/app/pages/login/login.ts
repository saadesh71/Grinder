import { Component, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';

import { Auth } from '../../core/auth/auth.service';
import { ProgressStore } from '../../core/state/progress.store';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  readonly redirectTo = input<string | undefined>();

  private readonly auth = inject(Auth);
  private readonly progress = inject(ProgressStore);
  private readonly router = inject(Router);

  protected readonly email = signal('');
  protected readonly password = signal('');
  protected readonly busy = signal(false);
  protected readonly error = signal<string | null>(null);

  protected async submit(): Promise<void> {
    if (this.busy()) return;
    this.error.set(null);
    this.busy.set(true);

    try {
      await this.auth.signIn(this.email().trim(), this.password());
      // Seeds on first sign-in, so the rotation exists before the first paint.
      await this.progress.load();
      await this.router.navigateByUrl(this.redirectTo() ?? '/dashboard');
    } catch (cause) {
      this.error.set(
        cause instanceof Error && cause.message
          ? cause.message
          : 'Could not sign in. Check the email and password.',
      );
    } finally {
      this.busy.set(false);
    }
  }
}
