import { Controller, Get, Post, Query, Body, UseGuards, Req } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { SmsService } from './sms.service';
import { SmsSyncRequestDto } from '../common/dto/items.dto';

@UseGuards(AuthGuard('jwt'))
@Controller('sms')
export class SmsController {
  constructor(private readonly service: SmsService) {}

  @Get()
  async list(@Req() req: any, @Query('updated_since') updatedSince?: string) {
    const items = await this.service.list(req.user.userId, updatedSince ? Number(updatedSince) : undefined);
    return { items };
  }

  @Post('sync')
  async sync(@Req() req: any, @Body() body: SmsSyncRequestDto) {
    const saved = await this.service.upsertMany(req.user.userId, body.items);
    const mapped = saved.map((entity) => ({
      ...entity,
      id: entity.internalId ?? entity.id,
    }));

    return { items: mapped  };
  }
}


