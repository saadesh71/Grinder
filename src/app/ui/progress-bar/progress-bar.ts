import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-progress-bar',
  template: `
    <div
      class="track"
      role="progressbar"
      [attr.aria-valuenow]="percent()"
      aria-valuemin="0"
      aria-valuemax="100"
      [attr.aria-label]="label()"
    >
      <div class="fill" [style.width.%]="percent()" [class.is-complete]="percent() === 100"></div>
    </div>
  `,
  styles: `
    /* Colours come from custom properties so a parent can restyle the bar
       (the hero card needs a light-on-dark variant) without ::ng-deep. */
    .track {
      height: 6px;
      border-radius: var(--radius-pill);
      background: var(--pb-track, var(--progress-track));
      overflow: hidden;
    }

    .fill {
      height: 100%;
      border-radius: inherit;
      background: var(--pb-fill, var(--accent-strong));
      transition: width 0.25s ease;
    }

    .fill.is-complete {
      background: var(--pb-fill-complete, var(--ok));
    }
  `,
})
export class ProgressBar {
  /** 0..1 */
  readonly value = input.required<number>();
  readonly label = input<string>('Progress');

  protected readonly percent = computed(() =>
    Math.round(Math.min(1, Math.max(0, this.value())) * 100),
  );
}
