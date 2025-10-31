import { Column, Entity, PrimaryGeneratedColumn, Index, ManyToOne, JoinColumn } from 'typeorm';
import { UserEntity } from '../users/user.entity';

@Entity({ name: 'recordings' })
export class RecordingEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => UserEntity, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: UserEntity;

  @Column({ type: 'varchar', length: 255 })
  fileName: string;

  @Column({ type: 'varchar', length: 500 })
  fileUrl: string;

  @Index()
  @Column({ type: 'varchar', length: 50 })
  phoneNumber: string;

  @Column({ type: 'varchar', length: 200, nullable: true })
  contactName?: string | null;

  @Index()
  @Column({ type: 'bigint' })
  timestamp: number;

  @Column({ type: 'int' })
  duration: number;

  @Column({ type: 'bigint', nullable: true })
  uploadTime?: number | null;
}


