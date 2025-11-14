import { Controller, Get, Post, Query, Body, UseGuards, Req } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CallLogsService } from './call-logs.service';
import { CallLogsSyncRequestDto } from '../common/dto/items.dto';

@UseGuards(AuthGuard('jwt'))
@Controller('call-logs')
export class CallLogsController {
  constructor(private readonly service: CallLogsService) {}

  @Get()
  async list(
    @Req() req: any,
    @Query('limit') limit?: string,
    @Query('offset') offset?: string,
    @Query('updated_since') updatedSince?: string,
  ) {
    const items = await this.service.list(
      req.user.userId,
      limit ? Number(limit) : undefined,
      offset ? Number(offset) : undefined,
      updatedSince ? Number(updatedSince) : undefined,
    );
    return { items };
  }

  @Post('sync')
  async sync(@Req() req: any, @Body() body: CallLogsSyncRequestDto) {
    const saved = await this.service.upsertMany(req.user.userId, body.items);
    const mapped = saved.map((entity) => ({
      ...entity,
      id: entity.internalId ?? entity.id,
    }));

    return { items: mapped  };
  }
}


