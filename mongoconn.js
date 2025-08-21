// mongoconn.js
const mongoose = require("mongoose");

async function main() {
  try {
    // await mongoose.connect("mongodb://127.0.0.1:27017/revise_major");
    const dbUrl= process.env.ATLASDB_URL;
    await mongoose.connect(dbUrl);
    console.log("✅ Connected to DB atlas");
  } catch (err) {
    console.error("❌ Error connecting to DB:", err);
  }
}

module.exports = main;
