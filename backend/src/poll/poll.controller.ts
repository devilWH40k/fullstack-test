import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { KeycloakAuthGuard } from '../auth/keycloak.guard';
import { Poll } from '../entities/poll.entity';
import { PollService } from './poll.service';
import type { CreatePollDto } from './poll.types';

@Controller('polls')
export class PollController {
  constructor(private readonly pollService: PollService) {}

  @UseGuards(KeycloakAuthGuard)
  @Get()
  async getPolls(): Promise<Poll[]> {
    return this.pollService.getAllPolls();
  }

  @UseGuards(KeycloakAuthGuard)
  @Post()
  async createPoll(@Body() body: CreatePollDto): Promise<Poll> {
    return this.pollService.addPoll(body);
  }
}

