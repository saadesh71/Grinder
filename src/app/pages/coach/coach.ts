import { Component } from '@angular/core';

@Component({
  selector: 'app-coach',
  template: `
    <div class="stack">
      <header>
        <h1 class="page-title">Coach</h1>
        <p class="page-subtitle">Revision weaving, new topic planning, pace adjustment.</p>
      </header>
      <section class="card">
        <p class="page-subtitle">The chat UI is built before the Claude endpoint is wired in.</p>
      </section>
    </div>
  `,
})
export class Coach {}
