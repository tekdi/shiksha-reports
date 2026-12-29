import { Column } from 'typeorm';

/**
 * The four mandatory audit columns shared by every table.
 *
 *  sourceCreatedAt / sourceUpdatedAt : when the record was created / last changed in the
 *      SOURCE system (taken from the event or API payload). NOT NULL; the DB default is
 *      only a safety net used when the source sends nothing.
 *  createdOn / updatedOn : DB time. createdOn is set once by the DB default on insert;
 *      updatedOn is set on insert and refreshed by the set_updated_on() trigger on every
 *      UPDATE. The application never writes these two (insert/update are disabled).
 *
 * TypeScript property names for the DB-time pair are prefixed with `db` because some
 * entities already have an unrelated `createdOn` property.
 */
export abstract class BaseTimestamps {
  @Column({ name: 'sourceCreatedAt', type: 'timestamptz', nullable: false, default: () => 'now()' })
  sourceCreatedAt: Date;

  @Column({ name: 'sourceUpdatedAt', type: 'timestamptz', nullable: false, default: () => 'now()' })
  sourceUpdatedAt: Date;

  @Column({ name: 'createdOn', type: 'timestamptz', nullable: false, default: () => 'now()', insert: false, update: false })
  dbCreatedOn: Date;

  @Column({ name: 'updatedOn', type: 'timestamptz', nullable: false, default: () => 'now()', insert: false, update: false })
  dbUpdatedOn: Date;
}
