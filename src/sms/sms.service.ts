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

  upsertMany(userId: number, items: Partial<SmsEntity>[]) {
    const entities = items.map((i) => {
      const { id, ...rest } = i; // remove o id recebido do app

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


