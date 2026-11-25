
import { Hono } from "hono";
import { serve } from "@hono/node-server";

import inventarisRoute from "./routes/inventaris.js";
const app = new Hono();

// Halaman utama
app.get("/", (c) => {
  return c.json({
    pesan: "API Inventaris Laboratorium Berjalan"
  });
});

// Route inventaris
app.route("/api/inventaris", inventarisRoute);

// Menjalankan server
serve({
  fetch: app.fetch,
  port: 3000
});

console.log("Server berjalan di http://localhost:3000");
