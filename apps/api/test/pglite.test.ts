import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

describe("PGlite in-process Postgres", () => {
  let db: PGlite;

  beforeAll(() => {
    db = new PGlite();
  });

  afterAll(async () => {
    await db.close();
  });

  it("runs a trivial query with no Docker/socket required", async () => {
    const result = await db.query<{ answer: number }>("SELECT 1 + 1 AS answer");
    expect(result.rows).toEqual([{ answer: 2 }]);
  });

  it("creates a table and round-trips a row", async () => {
    await db.exec("CREATE TABLE smoke_test (id SERIAL PRIMARY KEY, label TEXT NOT NULL)");
    await db.query("INSERT INTO smoke_test (label) VALUES ($1)", ["ci"]);
    const result = await db.query<{ label: string }>("SELECT label FROM smoke_test");
    expect(result.rows).toEqual([{ label: "ci" }]);
  });
});
