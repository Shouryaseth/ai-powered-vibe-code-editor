import { serve } from "@hono/node-server";
import { Hono } from "hono";

const app = new Hono();

app.get("/", (c) => {
  return c.html("<h1>VibeCode Hono Playground</h1><p>Server is running!</p>");
});

app.get("/api/hello", (c) => {
  return c.json({ message: "Hello from Hono!" });
});

const port = 3000;
console.log(`Hono server running on http://localhost:${port}`);

serve({
  fetch: app.fetch,
  port,
});
