import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PassportModule } from '@nestjs/passport';
import { SettingsEntity } from '../entities/settings.entity';
import { SettingsService } from './settings.service';
import { SettingsController } from './settings.controller';
import { UsersModule } from '../users/users.module';
import { UserEntity } from 'src/users/user.entity';

@Module({
  imports: [PassportModule, UsersModule, TypeOrmModule.forFeature([SettingsEntity, UserEntity])],
  providers: [SettingsService],
  controllers: [SettingsController],
})
export class SettingsModule {}


