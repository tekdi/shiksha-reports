import { AsyncLocalStorage } from 'async_hooks';

/**
 * Per-message context. The Kafka consumer wraps each message in this so that
 * transforms/handlers can fall back to the broker timestamp without having the
 * value threaded through every method signature.
 */
export const messageContext = new AsyncLocalStorage<{ kafkaTimestamp?: Date }>();

export function toValidDate(value: unknown): Date | undefined {
  if (value === null || value === undefined || value === '') return undefined;
  const d = value instanceof Date ? value : new Date(value as any);
  return isNaN(d.getTime()) ? undefined : d;
}

function firstDate(sources: any[], keys: string[]): Date | undefined {
  for (const src of sources) {
    if (!src) continue;
    for (const key of keys) {
      const d = toValidDate(src[key]);
      if (d) return d;
    }
  }
  return undefined;
}

export interface SourceTimestamps {
  sourceCreatedAt?: Date;
  sourceUpdatedAt?: Date;
}

/**
 * Builds the source* columns from the incoming payload(s). The first source that has a
 * value wins, so pass the most specific object first (e.g. [task, message]).
 *
 *  sourceCreatedAt: createdAt | createdOn from the payload only. When absent it is left
 *                   undefined so an INSERT uses the column default (DB time) and an
 *                   UPDATE leaves the stored value alone.
 *  sourceUpdatedAt: updatedAt | updatedOn from the payload, else the Kafka message
 *                   timestamp, else createdAt. When nothing is available it is left
 *                   undefined (DB default on insert, unchanged on update).
 *
 * Undefined keys are never emitted, so they cannot reach an upsert's overwrite list.
 */
export function sourceTimestamps(...sources: any[]): SourceTimestamps {
  const kafka = messageContext.getStore()?.kafkaTimestamp;
  const created = firstDate(sources, ['createdAt', 'createdOn']);
  const updated =
    firstDate(sources, ['updatedAt', 'updatedOn']) ?? kafka ?? created;

  const result: SourceTimestamps = {};
  if (created) result.sourceCreatedAt = created;
  if (updated) result.sourceUpdatedAt = updated;
  return result;
}
