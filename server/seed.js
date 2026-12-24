require("dotenv").config();
const mongoose = require("mongoose");
const Equipment = require("./models/Equipment");

const items = [
  { name: "3D Printer", description: "For prototyping models" },
  { name: "Oscilloscope", description: "For viewing signals" },
  { name: "Raspberry Pi Kit", description: "For IoT projects" }
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  for (const item of items) {
    await Equipment.updateOne({ name: item.name }, item, { upsert: true });
  }
  console.log("Equipment added");
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err.message);
  process.exit(1);
});