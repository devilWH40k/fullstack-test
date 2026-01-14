import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import Keycloak from 'keycloak-js';

@Component({
  selector: 'app-home-page',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomePage {
  private readonly keycloak = inject(Keycloak);
  private readonly router = inject(Router);

  async login(): Promise<void> {
    try {
      await this.keycloak.login({
        redirectUri: window.location.origin + '/polls',
      });
      this.router.navigate(['/polls']);
    } catch (error) {
      console.error('Login failed:', error);
    }
  }
}
