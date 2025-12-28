"use strict";

const express = require("express");
const app = express();
const PORT = 8081;

let pets = require("./petData");

app.use(express.json());
app.use(express.static(__dirname));

app.get("/api/pets", (req, res) => {
  res.json(pets);
});

app.get("/api/pets/:id", (req, res) => {
  const pet = pets.find(p => p.id === Number(req.params.id));
  res.json(pet);
});

// 好きなポイント追加（POST）
app.post("/api/pets/:id/likes", (req, res) => {
  const pet = pets.find(p => p.id === Number(req.params.id));
  pet.likes.push(req.body.text);
  res.json(pet);
});

// 好きなポイント削除（DELETE）
app.delete("/api/pets/:id/likes/:index", (req, res) => {
  const pet = pets.find(p => p.id === Number(req.params.id));
  pet.likes.splice(Number(req.params.index), 1);
  res.json(pet);
});

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});
