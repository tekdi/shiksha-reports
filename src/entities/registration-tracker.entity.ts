import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { BaseTimestamps } from './base-timestamps.entity';

@Entity('RegistrationTracker')
export class RegistrationTracker extends BaseTimestamps {
  @PrimaryGeneratedColumn({ name: 'REGID' })
  regId: number;

  @Column({ name: 'UserID', type: 'uuid' })
  userId: string;

  @Column({ name: 'RoleID', type: 'uuid' })
  roleId: string;

  @Column({ name: 'TenantID', type: 'uuid', nullable: true })
  tenantId: string;

  @Column({ 
    name: 'PlatformRegnDate', 
    type: 'timestamptz', 
    nullable: true 
  })
  platformRegnDate: Date;

  @Column({ 
    name: 'TenantRegnDate', 
    type: 'timestamptz', 
    nullable: true 
  })
  tenantRegnDate: Date;

  @Column({
    name: 'status',
    type: 'varchar',
    length: 50,
    nullable: true,
  })
  status: string;

  @Column({ 
    name: 'Reason', 
    type: 'varchar', 
    length: 500,
    nullable: true 
  })
  reason?: string;
}