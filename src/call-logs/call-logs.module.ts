import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PassportModule } from '@nestjs/passport';
import { CallLogEntity } from '../entities/call-log.entity';
import { CallLogsService } from './call-logs.service';
import { CallLogsController } from './call-logs.controller';
import { UserEntity } from 'src/users/user.entity';

@Module({
  imports: [PassportModule, TypeOrmModule.forFeature([CallLogEntity, UserEntity])],
  providers: [CallLogsService],
  controllers: [CallLogsController],
})
export class CallLogsModule {}


