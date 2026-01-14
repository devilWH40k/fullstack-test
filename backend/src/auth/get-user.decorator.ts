import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { KeycloakUser } from './auth.types';

export const GetUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): KeycloakUser => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);
