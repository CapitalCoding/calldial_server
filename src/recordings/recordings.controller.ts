import { Body, Controller, Delete, Get, Param, Post, Query, UploadedFile, UseGuards, UseInterceptors, Req } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import * as path from 'path';
import { RecordingsService } from './recordings.service';

@UseGuards(AuthGuard('jwt'))
@Controller('recordings')
export class RecordingsController {
  constructor(private readonly service: RecordingsService) {}

  @Get()
  async list(
    @Req() req: any,
    @Query('phoneNumber') phoneNumber?: string,
    @Query('updated_since') updatedSince?: string,
  ) {
    const items = await this.service.list(req.user.userId, phoneNumber, updatedSince ? Number(updatedSince) : undefined);
    return { items };
  }

  @Post('upload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: path.join(process.cwd(), 'uploads'),
        filename: (req, file, cb) => {
          const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, unique + path.extname(file.originalname));
        },
      }),
      limits: { fileSize: 100 * 1024 * 1024 },
    }),
  )
  async upload(
    @Req() req: any,
    @UploadedFile() file: Express.Multer.File,
    @Body('metadata') metadata: string,
  ) {
    const meta = JSON.parse(metadata || '{}');
    const created = await this.service.create(req.user.userId, {
      fileName: meta.fileName || file.originalname,
      fileUrl: `/uploads/${file.filename}`,
      phoneNumber: meta.phoneNumber,
      contactName: meta.contactName,
      timestamp: Number(meta.timestamp),
      duration: Number(meta.duration),
      uploadTime: Date.now(),
    });
    return { id: created.id, fileUrl: created.fileUrl, uploadTime: created.uploadTime };
  }

  @Delete(':id')
  async delete(@Req() req: any, @Param('id') id: string) {
    await this.service.delete(req.user.userId, Number(id));
    return { statusCode: 204 };
  }
}


