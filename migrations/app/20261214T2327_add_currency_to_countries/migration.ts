#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/16d59849166a6d70d5e64bd50a508bddd3f69731114053c0f5236fd02436935f/contract';
import endContract from '../../snapshots/16d59849166a6d70d5e64bd50a508bddd3f69731114053c0f5236fd02436935f/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/5c5f736bedfb5adca892d588a64b14524e8f32c350a9caa7b2d3002ebc0eec69/contract';
import startContract from '../../snapshots/5c5f736bedfb5adca892d588a64b14524e8f32c350a9caa7b2d3002ebc0eec69/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addRequiredColumnToEmptyTable({
        schema: 'public',
        table: 'Countries',
        column: 'currencyId',
        type: 'int4',
      }),
      this.createIndex({
        schema: 'public',
        table: 'Countries',
        index: 'Countries_currencyId_idx_807c74e9',
        columns: ['currencyId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Countries',
        foreignKey: {
          name: 'Countries_currencyId_fkey',
          columns: ['currencyId'],
          references: { schema: 'public', table: 'Currencies', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
