import type { ColumnDefinitions, MigrationBuilder } from "node-pg-migrate";

export const shorthands: ColumnDefinitions | undefined = undefined;

// Empty on purpose (KAN-4): proves the migration runner is wired end-to-end
// against a fresh database before any real schema (KAN-11+) lands.
export async function up(_pgm: MigrationBuilder): Promise<void> {}

export async function down(_pgm: MigrationBuilder): Promise<void> {}
