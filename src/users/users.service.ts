import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly usersRepo: Repository<UserEntity>,
  ) {}

  findByUsername(username: string) {
    return this.usersRepo.findOne({ where: { username } });
  }

  findById(id: number) {
    return this.usersRepo.findOne({ where: { id } });
  }

  async create(user: Partial<UserEntity>) {
    const entity = this.usersRepo.create(user);
    return this.usersRepo.save(entity);
  }

  async setRefreshTokenHash(userId: number, refreshTokenHash: string | null) {
    await this.usersRepo.update({ id: userId }, { refreshTokenHash });
  }
}


