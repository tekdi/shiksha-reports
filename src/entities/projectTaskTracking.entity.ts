// ==========================
// ProjectTaskTracking.entity.ts
// ==========================
import { Entity, PrimaryColumn, Column } from 'typeorm';
import { BaseTimestamps } from './base-timestamps.entity';

@Entity({ name: 'ProjectTaskTracking' })
export class ProjectTaskTracking extends BaseTimestamps {
  @PrimaryColumn()
  ProjectTaskTrackingId: string;

  @Column()
  ProjectId: string;

  @Column()
  ProjectTaskId: string;

  @Column({ type: 'uuid', nullable: true })
  CohortId: string;


  @Column({ type: 'uuid', nullable: true })
  CreatedBy: string;

  @Column({ type: 'uuid', nullable: true })
  UpdatedBy: string;

}
