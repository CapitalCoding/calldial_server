import { Column, Entity, PrimaryGeneratedColumn, Index, ManyToOne, JoinColumn } from 'typeorm';
import { UserEntity } from '../users/user.entity';

@Entity({ name: 'sms' })
export class SmsEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', nullable: false })
  internalId: number;
  
  @ManyToOne(() => UserEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: UserEntity;

  @Column({ type: 'varchar', length: 100 })
  address: string;

  @Column({ type: 'text' })
  body: string;

  @Index()
  @Column({ type: 'bigint' })
  timestamp: number;

  @Column({ type: 'enum', enum: ['SENT', 'RECEIVED'] })
  type: 'SENT' | 'RECEIVED';

  @Column({ type: 'bigint', nullable: true })
  lastSyncTime?: number | null;
}


