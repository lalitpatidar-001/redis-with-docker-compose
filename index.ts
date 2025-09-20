import type { Response } from "express";
import { url } from "inspector";
const express = require('express');
const { connectRedis, redisClient } = require('./redis');
const dotenv = require("dotenv");
dotenv.config(); // loads .env variables into process.env
const app = express();

console.log("env", process.env.REDIS_URL)
app.get("/user", async (req: Request, res: Response) => {
  try {
    // Check if users are cached
    const cached = await redisClient.get("userList");
    if (cached) {
      return res.json({ source: "cache", data: JSON.parse(cached) });
    }

    // Simulate fetching from DB
    const users = [
      { id: 1, name: "Lalit" },
      { id: 2, name: "Alex" },
    ];

    // Cache data for 60 seconds
    await redisClient.setEx("userList", 60, JSON.stringify(users));

    res.json({ source: "db", data: users });
  } catch (err) {
    console.error("Error in /user route:", err);
    res.status(500).send("Internal Server Error");
  }
});

connectRedis();

app.listen(3001, () => {
  console.log("Connected")
});


