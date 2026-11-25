
import { Hono } from "hono";
import inventaris from "../data.js";

const inventarisRoute = new Hono();

// GET semua data inventaris
inventarisRoute.get("/", (c) => {
  return c.json({
    pesan: "Berhasil mengambil data inventaris",
    data: inventaris
  });
});

// GET data inventaris berdasarkan ID
inventarisRoute.get("/:id", (c) => {
  const id = Number(c.req.param("id"));

  const barang = inventaris.find(
    (item) => item.id === id
  );

  if (!barang) {
    return c.json({
      pesan: "Data inventaris tidak ditemukan"
    }, 404);
  }

  return c.json({
    pesan: "Berhasil mengambil detail inventaris",
    data: barang
  });
});

// POST menambahkan data inventaris
inventarisRoute.post("/", async (c) => {
  const body = await c.req.json();

  const barangBaru = {
    id: inventaris.length > 0
      ? Math.max(...inventaris.map(item => item.id)) + 1
      : 1,
    nama: body.nama,
    kategori: body.kategori,
    jumlah: body.jumlah,
    kondisi: body.kondisi
  };

  inventaris.push(barangBaru);

  return c.json({
    pesan: "Barang berhasil ditambahkan",
    data: barangBaru
  }, 201);
});

export default inventarisRoute;
