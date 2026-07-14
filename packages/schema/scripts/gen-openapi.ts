import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { buildOpenApiDocument } from "../src/index.js";

const outPath = fileURLToPath(new URL("../openapi.json", import.meta.url));
writeFileSync(outPath, JSON.stringify(buildOpenApiDocument(), null, 2) + "\n");

console.log(`Wrote ${outPath}`);
