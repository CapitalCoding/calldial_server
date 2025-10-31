import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PassportModule } from '@nestjs/passport';
import { RecordingsService } from './recordings.service';
import { RecordingsController } from './recordings.controller';
import { RecordingEntity } from '../entities/recording.entity';
import { UserEntity } from 'src/users/user.entity';

@Module({
  imports: [PassportModule, TypeOrmModule.forFeature([RecordingEntity, UserEntity])],
  providers: [RecordingsService],
  controllers: [RecordingsController],
})
export class RecordingsModule {}


