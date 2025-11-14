import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CallLogEntity } from '../entities/call-log.entity';

@Injectable()
export class CallLogsService {
  constructor(
    @InjectRepository(CallLogEntity)
    private readonly repo: Repository<CallLogEntity>,
  ) {}

  list(userId: number, limit?: number, offset?: number, updatedSince?: number) {
    const qb = this.repo
      .createQueryBuilder('c')
      .where('c.userId = :uid', { uid: userId })
      .orderBy('c.timestamp', 'DESC');
    if (updatedSince) qb.andWhere('c.lastSyncTime IS NULL OR c.lastSyncTime >= :us', { us: updatedSince });
    if (limit) qb.limit(limit);
    if (offset) qb.offset(offset);
    return qb.getMany();
  }

  async upsertMany(userId: number, items: Partial<CallLogEntity>[]) {
      const entities = items.map((i) => {
      const { id, ...rest } = i;

      return this.repo.create({
        ...rest,
        internalId: id,
        user: { id: userId } as any,
        lastSyncTime: Date.now(),
      });
    });

    return this.repo.save(entities);
  }
}


