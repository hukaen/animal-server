import express from "express";
import { ANIMALS } from "./animals.js";

const app = express();
const PORT = 4000;

app.get("/", (req, res) => {
  res.send("amitdin server ajillaj bn");
});

app.get("/animals", (req, res) => {
  res.json(ANIMALS);
});

app.get("/count", (req, res) => {
  res.json({ count: ANIMALS.length });
});

app.get("/random", (req, res) => {
  const randomOne = Math.floor(Math.random() * ANIMALS.length);
  const animal = ANIMALS.find((animal) => {
    return animal.id === randomOne;
  });

  res.json(animal);
});

app.get("/names", (req, res) => {
  const names = ANIMALS.map((animal) => {
    return animal.name;
  });
  res.json(names);
});

app.listen(PORT, () => {
  console.log(`Server: http://localhost:${PORT}`);
});
