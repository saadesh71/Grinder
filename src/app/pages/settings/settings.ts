import { Component } from '@angular/core';

@Component({
  selector: 'app-settings',
  template: `
    <div class="stack">
      <header>
        <h1 class="page-title">Settings</h1>
        <p class="page-subtitle">Plan switcher, coach connection status, and account.</p>
      </header>
      <section class="card">
        <p class="page-subtitle">Plans and account controls arrive with the storage layer.</p>
      </section>
    </div>
  `,
})
export class Settings {}
