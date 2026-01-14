import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Poll } from '../entities/poll.entity';
import { CreatePollDto } from './poll.types';

@Injectable()
export class PollService {
  constructor(
    @InjectRepository(Poll)
    private readonly pollRepository: Repository<Poll>,
  ) {}

  async getAllPolls(): Promise<Poll[]> {
    return this.pollRepository.find();
  }

  async addPoll(data: CreatePollDto): Promise<Poll> {
    const poll = this.pollRepository.create(data);
    return this.pollRepository.save(poll);
  }
}

