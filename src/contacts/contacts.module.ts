import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ContactEntity } from '../entities/contact.entity';
import { ContactsService } from './contacts.service';
import { ContactsController } from './contacts.controller';
import { PassportModule } from '@nestjs/passport';
import { UsersModule } from 'src/users/users.module';

@Module({
  imports: [PassportModule, UsersModule, TypeOrmModule.forFeature([ContactEntity])],
  providers: [ContactsService],
  controllers: [ContactsController],
})
export class ContactsModule {}


