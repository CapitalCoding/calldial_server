import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SettingsEntity } from '../entities/settings.entity';
import { UsersService } from '../users/users.service';

@Injectable()
export class SettingsService {
  constructor(
    @InjectRepository(SettingsEntity)
    private readonly repo: Repository<SettingsEntity>,
    private readonly users: UsersService,
  ) {}

  async getForUser(userId: number) {
    let settings = await this.repo.findOne({ where: { user: { id: userId } }, relations: ['user'] });
    if (!settings) {
      const user = await this.users.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }
      settings = await this.repo.save(this.repo.create({ user, uploadOverWifiOnly: true, autoRecordEnabled: false }));
    }
    return settings;
  }

  async updateForUser(userId: number, input: Partial<SettingsEntity>) {
    const settings = await this.getForUser(userId);
    Object.assign(settings, input);
    return this.repo.save(settings);
  }
}


