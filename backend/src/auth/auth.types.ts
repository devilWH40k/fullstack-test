import { Request } from 'express';

export interface KeycloakUser {
  sub: string;
  username: string;
  roles: string[];
  email?: string;
}

export interface AuthenticatedRequest extends Request {
  user: KeycloakUser;
}

