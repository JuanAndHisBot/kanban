import { describe, expect, it } from "vitest";
import { CRYPTO_PACKAGE_NAME } from "../src/index.js";

describe("@kanban/crypto placeholder", () => {
  it("exports a package name", () => {
    expect(CRYPTO_PACKAGE_NAME).toBe("@kanban/crypto");
  });
});
