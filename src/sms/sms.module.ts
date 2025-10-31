import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PassportModule } from '@nestjs/passport';
import { SmsEntity } from '../entities/sms.entity';
import { SmsService } from './sms.service';
import { SmsController } from './sms.controller';
import { UserEntity } from 'src/users/user.entity';

@Module({
  imports: [PassportModule, TypeOrmModule.forFeature([SmsEntity, UserEntity])],
  providers: [SmsService],
  controllers: [SmsController],
})
export class SmsModule {}


