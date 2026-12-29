import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { BaseTimestamps } from './base-timestamps.entity';

@Entity({ name: 'CohortMember', schema: 'public' })
export class CohortMember extends BaseTimestamps {
  @PrimaryGeneratedColumn('uuid')
  CohortMemberID: string;

  @Column({ type: 'uuid', nullable: false })
  CohortID: string;

  @Column({ type: 'uuid', nullable: false })
  UserID: string;
 
  @Column({ type: 'varchar', length: 50, nullable: false })
  MemberStatus: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  StatusReason: string;

  @Column({ type: 'uuid', nullable: false })
  AcademicYearID: string;

}
