import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  template: `
    <div class="stack">
      <header>
        <h1 class="page-title">Dashboard</h1>
        <p class="page-subtitle">Streak, current rotation item, and today's nudge.</p>
      </header>
      <section class="card">
        <p class="page-subtitle">Widgets arrive once the rotation store is wired up.</p>
      </section>
    </div>
  `,
})
export class Dashboard {}
