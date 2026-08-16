import {
  Component,
  effect,
  ElementRef,
  input,
  model,
  output,
  viewChild,
} from '@angular/core';

/**
 * The 15-minute unstuck rule, surfaced at the moment it is needed rather than
 * buried in a document. PLAN.md names getting stuck and giving up as the
 * single biggest threat to consistency, so this is a first-class widget.
 *
 * Uses a native <dialog>, which gives focus trapping, Escape-to-close, and
 * inert background content without hand-rolling any of it.
 */
@Component({
  selector: 'app-stuck-modal',
  template: `
    <dialog #dialog class="sheet" (close)="open.set(false)" (click)="onBackdropClick($event)">
      <div class="body">
        <header class="head">
          <div>
            <p class="eyebrow">The 15-minute rule</p>
            <h2 class="title">{{ problemTitle() ?? 'Stuck?' }}</h2>
          </div>
          <button class="close" type="button" (click)="close()">
            <span class="sr-only">Close</span>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" width="20" height="20">
              <path
                d="M6 6l12 12M18 6L6 18"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
          </button>
        </header>

        <ol class="steps">
          <li>Set a 15-minute timer when you start the problem.</li>
          <li>No real progress at 15 minutes? Read the <strong>approach</strong>, not the code.</li>
          <li>Close it. Try again for 10 more minutes.</li>
          <li>
            Still stuck? Read the full solution line by line, close it, then write it yourself from
            memory.
          </li>
          <li>Log that you needed help. Revisit it cold in 3 days.</li>
          <li>For bugs in project code: look it up after 20 minutes. Don't spiral.</li>
        </ol>

        <p class="creed">
          The goal is never to figure it out alone. The goal is to finish the session having learned
          something.
        </p>

        @if (canLogHelp()) {
          <button class="btn btn-primary log" type="button" (click)="logHelp()">
            I needed help on this
          </button>
        }
      </div>
    </dialog>
  `,
  styleUrl: './stuck-modal.css',
})
export class StuckModal {
  readonly open = model(false);
  readonly problemTitle = input<string | null>(null);
  readonly canLogHelp = input(false);
  readonly neededHelp = output<void>();

  private readonly dialogRef = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    effect(() => {
      const dialog = this.dialogRef().nativeElement;
      if (this.open()) {
        if (!dialog.open) dialog.showModal();
      } else if (dialog.open) {
        dialog.close();
      }
    });
  }

  protected close(): void {
    this.open.set(false);
  }

  protected logHelp(): void {
    this.neededHelp.emit();
    this.close();
  }

  /** Clicking the backdrop (the dialog element itself) dismisses. */
  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === this.dialogRef().nativeElement) this.close();
  }
}
