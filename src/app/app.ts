import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { BottomNav } from './ui/bottom-nav/bottom-nav';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, BottomNav],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
