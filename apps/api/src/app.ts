import { Hono } from "hono";
import { HealthResponseSchema } from "@kanban/schema";

export const app = new Hono();

app.get("/health", (c) => {
  return c.json(HealthResponseSchema.parse({ status: "ok" }));
});
