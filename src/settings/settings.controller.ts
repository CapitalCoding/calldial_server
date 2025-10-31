import { Body, Controller, Get, Put, UseGuards, Req } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { SettingsService } from './settings.service';
import { SettingsDto } from '../common/dto/settings.dto';

@UseGuards(AuthGuard('jwt'))
@Controller('settings')
export class SettingsController {
  constructor(private readonly service: SettingsService) {}

  @Get()
  async get(@Req() req: any) {
    const s = await this.service.getForUser(req.user.userId);
    return { uploadOverWifiOnly: s.uploadOverWifiOnly, autoRecordEnabled: s.autoRecordEnabled };
  }

  @Put()
  async update(@Req() req: any, @Body() body: SettingsDto) {
    const s = await this.service.updateForUser(req.user.userId, body);
    return { uploadOverWifiOnly: s.uploadOverWifiOnly, autoRecordEnabled: s.autoRecordEnabled };
  }
}


