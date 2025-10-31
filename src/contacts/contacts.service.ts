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
    const entities = items.map((i) =>
      this.repo.create({ ...i, user: { id: userId } as any }),
    );
    const saved = await this.repo.save(entities);
    return saved;
  }
}


