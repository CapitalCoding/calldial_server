import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ContactEntity } from '../entities/contact.entity';

@Injectable()
export class ContactsService {
  constructor(
    @InjectRepository(ContactEntity)
    private readonly repo: Repository<ContactEntity>,
  ) {}

  list(userId: number, updatedSince?: number) {
    const qb = this.repo.createQueryBuilder('c').where('c.userId = :uid', { uid: userId });
    if (updatedSince) qb.andWhere('c.lastSyncTime IS NULL OR c.lastSyncTime >= :us', { us: updatedSince });
    return qb.getMany();
  }

  async upsertMany(userId: number, items: Partial<ContactEntity>[]) {
    const saved: ContactEntity[] = [];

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

    return saved
  }
}


