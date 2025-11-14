import { Controller, Get, Post, Query, Body, UseGuards, Req } from '@nestjs/common';
import { ContactsService } from './contacts.service';
import { ContactsSyncRequestDto } from '../common/dto/items.dto';
import { AuthGuard } from '@nestjs/passport';

@UseGuards(AuthGuard('jwt'))
@Controller('contacts')
export class ContactsController {
  constructor(private readonly service: ContactsService) {}

  @Get()
  async list(@Req() req: any, @Query('updated_since') updatedSince?: string) {
    const items = await this.service.list(req.user.userId, updatedSince ? Number(updatedSince) : undefined);
    return { items };
  }

  @Post('sync')
  async sync(@Req() req: any, @Body() body: ContactsSyncRequestDto) {
    const saved = await this.service.upsertMany(req.user.userId, body.items);
    const mapped = saved.map((entity) => ({
      ...entity,
      id: entity.internalId ?? entity.id,
    }));

    return { items: mapped  };
  }
}


