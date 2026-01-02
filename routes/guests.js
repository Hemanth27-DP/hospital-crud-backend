const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

const filePath = path.join(__dirname, "../guests.json");

function readData() {
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

function writeData(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

router.get("/", (req, res) => {
  const data = readData();
  res.json(data.guests);
});

router.get("/:id", (req, res) => {
  const data = readData();
  const guest = data.guests.find(g => g.id == req.params.id);
  res.json(guest);
});

router.put("/:id", (req, res) => {
  const data = readData();
  const index = data.guests.findIndex(g => g.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Record not found" });
  }

  data.guests[index] = {
    ...data.guests[index],
    hospitalId: req.body.hospitalId,
    hospitalName: req.body.hospitalName,
    patientId: req.body.patientId,
    patientName: req.body.patientName
  };

  writeData(data);
  res.json(data.guests[index]);
});

router.put("/:id", (req, res) => {
  const data = readData();
  const index = data.guests.findIndex(g => g.id == req.params.id);

  data.guests[index].name = req.body.name;
  data.guests[index].event = req.body.event;

  writeData(data);
  res.json(data.guests[index]);
});

router.delete("/:id", (req, res) => {
  const data = readData();
  data.guests = data.guests.filter(g => g.id != req.params.id);
  writeData(data);
  res.json({ message: "Guest deleted successfully" });
});

module.exports = router;
