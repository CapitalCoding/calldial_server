import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RecordingEntity } from '../entities/recording.entity';

@Injectable()
export class RecordingsService {
  constructor(
    @InjectRepository(RecordingEntity)
    private readonly repo: Repository<RecordingEntity>,
  ) {}

  list(userId: number, phoneNumber?: string, updatedSince?: number) {
    const qb = this.repo
      .createQueryBuilder('r')
      .where('r.userId = :uid', { uid: userId })
      .orderBy('r.timestamp', 'DESC');
    if (phoneNumber) qb.andWhere('r.phoneNumber = :p', { p: phoneNumber });
    if (updatedSince) qb.andWhere('r.uploadTime IS NULL OR r.uploadTime >= :us', { us: updatedSince });
    return qb.getMany();
  }

  async create(userId: number, input: Partial<RecordingEntity>) {
    const e = this.repo.create({ ...input, user: { id: userId } as any });
    return this.repo.save(e);
  }

  async delete(userId: number, id: number) {
    await this.repo.delete({ id, user: { id: userId } as any } as any);
  }
}


