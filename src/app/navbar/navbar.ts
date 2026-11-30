import { Component, effect, signal, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GuardService } from '../services/guard';
import { LoadingService } from '../services/loading-service';
import { Theme } from '../services/theme';
import { map } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';



@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    RouterLink,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  guardService = inject(GuardService);
  loadingService = inject(LoadingService);
  protected theme = inject(Theme);

  private breakpoints = inject(BreakpointObserver);

  isHandset = toSignal(
    this.breakpoints.observe(Breakpoints.Handset).pipe(map((result) => result.matches)),
    { initialValue: false },
  );
}
