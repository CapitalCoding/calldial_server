import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SmsEntity } from '../entities/sms.entity';

@Injectable()
export class SmsService {
  constructor(
    @InjectRepository(SmsEntity)
    private readonly repo: Repository<SmsEntity>,
  ) {}

  list(userId: number, updatedSince?: number) {
    const qb = this.repo
      .createQueryBuilder('s')
      .where('s.userId = :uid', { uid: userId })
      .orderBy('s.timestamp', 'DESC');
    if (updatedSince) qb.andWhere('s.lastSyncTime IS NULL OR s.lastSyncTime >= :us', { us: updatedSince });
    return qb.getMany();
  }

  async upsertMany(userId: number, items: Partial<SmsEntity>[]) {
    const saved: SmsEntity[] = [];

    for (const item of items) {
      const internalId = item.id;

      let existing = await this.repo.findOne({
        where: { 
          internalId: item.id, 
          user: { id: userId } 
        },
      });

      const { id: _, user, ...cleanItem } = item;

      if (existing) {
        this.repo.merge(existing, {
          ...cleanItem,
          lastSyncTime: Date.now(),
        });
        saved.push(await this.repo.save(existing));
      } else {
        const entity = this.repo.create({
          ...cleanItem,
          internalId,
          user: { id: userId } as any,
          lastSyncTime: Date.now(),
        });
        saved.push(await this.repo.save(entity));
      }
    }

    return saved;
  }
}


