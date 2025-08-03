import express from "express";
import dotenv from "dotenv";
import connectdb from "./utils/db.js";

dotenv.config();

const PORT = process.env.PORT || 8000;
const app = express();

connectdb();

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
