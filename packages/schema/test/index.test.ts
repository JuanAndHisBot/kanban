import { describe, expect, it } from "vitest";
import { buildOpenApiDocument } from "../src/index.js";

describe("buildOpenApiDocument", () => {
  it("generates a valid OpenAPI document with the health path", () => {
    const doc = buildOpenApiDocument();
    expect(doc.openapi).toBe("3.0.0");
    expect(doc.paths?.["/health"]).toBeDefined();
  });
});
