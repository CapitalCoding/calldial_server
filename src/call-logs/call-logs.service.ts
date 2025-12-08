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
    const saved: CallLogEntity[] = [];

    for (const item of items) {
      const internalId = item.id; // id do app
      
      let existing = await this.repo.findOne({
        where: { 
          internalId: item.id, 
          user: { id: userId } 
      },
      });

      const { id: _, user, ...cleanItem } = item;

      if (existing) {
        // Atualizar registro existente
        this.repo.merge(existing, {
          ...cleanItem,
          internalId,
          lastSyncTime: Date.now(),
        });
        saved.push(await this.repo.save(existing));
      } else {
        // Criar novo registro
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


