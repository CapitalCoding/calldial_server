import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';

// Feature modules (added incrementally)
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ContactsModule } from './contacts/contacts.module';
import { CallLogsModule } from './call-logs/call-logs.module';
import { RecordingsModule } from './recordings/recordings.module';
import { SmsModule } from './sms/sms.module';
import { SettingsModule } from './settings/settings.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.MYSQL_HOST || 'localhost',
      port: Number(process.env.MYSQL_PORT || 3306),
      username: process.env.MYSQL_USER || 'root',
      password: process.env.MYSQL_PASSWORD || '',
      database: process.env.MYSQL_DB || 'calldial',
      synchronize: true,
      entities: [
        __dirname + '/entities/*.entity{.ts,.js}',
        __dirname + '/users/*.entity{.ts,.js}'
      ],
      logging: ['query', 'schema'],
    }),
    UsersModule,
    AuthModule,
    ContactsModule,
    CallLogsModule,
    RecordingsModule,
    SmsModule,
    SettingsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
