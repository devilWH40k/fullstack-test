import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { AppService } from './app.service';
import { KeycloakAuthGuard } from './auth/keycloak.guard';
import type { AuthenticatedRequest } from './auth/auth.types';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('protected')
  @UseGuards(KeycloakAuthGuard)
  getProtected(@Req() req: AuthenticatedRequest) {
    return {
      message: 'You have access to this protected route!',
      user: req.user,
    };
  }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
