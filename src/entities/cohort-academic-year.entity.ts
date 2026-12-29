import { Entity, PrimaryColumn, Column } from 'typeorm';
import { BaseTimestamps } from './base-timestamps.entity';

@Entity({ name: 'CohortAcYr_Mapping', schema: 'public' })
export class CohortAcademicYear extends BaseTimestamps {
  @PrimaryColumn('uuid', { name: 'CohortAcYrMappingID' })
  cohortAcYrMappingId: string;

  @Column({ name: 'AcYrID', type: 'uuid', nullable: false })
  acYrId: string;

  @Column({ name: 'CohortID', type: 'uuid', nullable: false })
  cohortId: string;

  @Column({ name: 'TenantID', type: 'uuid', nullable: false })
  tenantId: string;
}
