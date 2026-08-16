import { Component } from '@angular/core';

@Component({
  selector: 'app-completed',
  template: `
    <div class="stack">
      <header>
        <h1 class="page-title">Completed</h1>
        <p class="page-subtitle">Everything finished, searchable, ready to send back for revision.</p>
      </header>
      <section class="card">
        <p class="page-subtitle">The completed pool fills up as you finish rotation items.</p>
      </section>
    </div>
  `,
})
export class Completed {}
