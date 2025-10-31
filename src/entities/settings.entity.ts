import { Column, Entity, OneToOne, PrimaryGeneratedColumn, JoinColumn } from 'typeorm';
import { UserEntity } from '../users/user.entity';

@Entity({ name: 'settings' })
export class SettingsEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @OneToOne(() => UserEntity)
  @JoinColumn({ name: 'user_id' })
  user: UserEntity;

  @Column({ type: 'boolean', default: true })
  uploadOverWifiOnly: boolean;

  @Column({ type: 'boolean', default: false })
  autoRecordEnabled: boolean;
}


