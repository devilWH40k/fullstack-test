import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import Keycloak from 'keycloak-js';

export const authGuard: CanActivateFn = async () => {
  const keycloak = inject(Keycloak);
  const isLoggedIn = await keycloak.authenticated;

  if (!isLoggedIn) {
    await keycloak.login();
    return false;
  }

  return true;
};
