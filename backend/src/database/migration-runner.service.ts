import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class MigrationRunnerService implements OnApplicationBootstrap {
  private readonly logger = new Logger(MigrationRunnerService.name);

  constructor(private readonly dataSource: DataSource) {}

  async onApplicationBootstrap(): Promise<void> {
    if (!this.dataSource.isInitialized) {
      this.logger.log('Initializing database connection for migrations...');
      await this.dataSource.initialize();
    }

    this.logger.log('Running pending database migrations (if any)...');
    await this.dataSource.runMigrations();
    this.logger.log('Database migrations completed');
  }
}

