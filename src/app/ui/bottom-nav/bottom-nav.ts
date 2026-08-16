import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  readonly path: string;
  readonly label: string;
  /** Single-path SVG glyph, drawn at 24x24 with currentColor. */
  readonly icon: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  {
    path: '/dashboard',
    label: 'Home',
    icon: 'M3 10.5 12 3l9 7.5M5.5 9.5V20a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9.5',
  },
  {
    path: '/rotation',
    label: 'Rotation',
    icon: 'M4 7h16M4 12h16M4 17h10M17.5 15.5l2 1.5-2 1.5',
  },
  {
    path: '/completed',
    label: 'Completed',
    icon: 'M5 12.5 10 17l9-10',
  },
  {
    path: '/coach',
    label: 'Coach',
    icon: 'M4 5.5h16v11H13l-4.5 3.5V16.5H4z',
  },
  {
    path: '/behavioral',
    label: 'STAR',
    icon: 'm12 3.5 2.6 5.6 6 .8-4.4 4.2 1.1 6.1-5.3-3-5.3 3 1.1-6.1L3.4 9.9l6-.8z',
  },
];

@Component({
  selector: 'app-bottom-nav',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="nav" aria-label="Primary">
      <ul class="nav-list">
        @for (item of items; track item.path) {
          <li>
            <a
              class="nav-link"
              [routerLink]="item.path"
              routerLinkActive="is-active"
              ariaCurrentWhenActive="page"
            >
              <svg class="nav-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path
                  [attr.d]="item.icon"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.9"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              <span class="nav-label">{{ item.label }}</span>
            </a>
          </li>
        }
      </ul>
    </nav>
  `,
  styleUrl: './bottom-nav.css',
})
export class BottomNav {
  protected readonly items = NAV_ITEMS;
}
