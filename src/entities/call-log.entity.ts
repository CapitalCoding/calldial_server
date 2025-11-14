import { Column, Entity, PrimaryGeneratedColumn, Index, ManyToOne, JoinColumn } from 'typeorm';
import { UserEntity } from '../users/user.entity';

@Entity({ name: 'call_logs' })
export class CallLogEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', nullable: false })
  internalId: number;

  @ManyToOne(() => UserEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: UserEntity;

  @Index()
  @Column({ type: 'varchar', length: 50 })
  phoneNumber: string;

  @Column({ type: 'varchar', length: 200, nullable: true })
  contactName?: string | null;

  @Column({ type: 'enum', enum: ['INCOMING', 'OUTGOING', 'MISSED', 'REJECTED'] })
  callType: 'INCOMING' | 'OUTGOING' | 'MISSED' | 'REJECTED';

  @Column({ type: 'int' })
  duration: number;

  @Index()
  @Column({ type: 'bigint' })
  timestamp: number;

  @Column({ type: 'bigint', nullable: true })
  lastSyncTime?: number | null;

  @Column({ type: 'boolean', default: false })
  interacted: boolean;

  @Column({ type: 'varchar', length: 200, nullable: true })
  interactorName?: string | null;

  @Column({ type: 'int', nullable: true, default: 0 })
  simSlot: number;
}


