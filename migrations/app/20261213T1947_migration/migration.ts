#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/213997b6fd3d24f06b391ce10d476b5e18ef67829cebd575a931a3fc0cea1bcc/contract';
import startContract from '../../snapshots/213997b6fd3d24f06b391ce10d476b5e18ef67829cebd575a931a3fc0cea1bcc/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/5c5f736bedfb5adca892d588a64b14524e8f32c350a9caa7b2d3002ebc0eec69/contract';
import endContract from '../../snapshots/5c5f736bedfb5adca892d588a64b14524e8f32c350a9caa7b2d3002ebc0eec69/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'Countries',
        columns: [
          col('code', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('name', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Countries',
        constraint: 'Countries_code_key',
        columns: ['code'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Countries',
        constraint: 'Countries_name_key',
        columns: ['name'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
