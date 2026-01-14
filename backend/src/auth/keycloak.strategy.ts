import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy, StrategyOptionsWithoutRequest } from 'passport-jwt';
import * as jwksRsa from 'jwks-rsa';
import { JwtPayload } from 'jsonwebtoken';
import { KeycloakUser } from './auth.types';

@Injectable()
export class KeycloakStrategy extends PassportStrategy(Strategy, 'keycloak') {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKeyProvider: jwksRsa.passportJwtSecret({
        jwksUri: 'http://keycloak:8080/realms/master/protocol/openid-connect/certs',
        cache: true,
        rateLimit: true,
      }),
      algorithms: ['RS256'],
    } as StrategyOptionsWithoutRequest);
  }

  async validate(payload: JwtPayload): Promise<KeycloakUser> {
    return {
      username: payload.preferred_username,
      roles: payload.realm_access?.roles || [],
      sub: payload.sub || '',
    };
  }
}
