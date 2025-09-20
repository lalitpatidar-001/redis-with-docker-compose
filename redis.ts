// src/redisClient.ts

/**
 * Step 1: Import createClient from redis
 * createClient() creates a Redis client instance
 */
import { createClient } from "redis";

// Step 2: Create Redis client
// Use 'url' to connect to Redis server. 
// Here we use localhost:6379. Change if using Docker or remote host.
const redisClient = createClient({
  url: "redis://127.0.0.1:6379",
});

/**
 * Step 3: Attach event listeners
 * These help in logging connection status and errors
 */

// Fired when there is a Redis connection error
redisClient.on("error", (err) => {
  console.error("Redis Client Error:", err); // log detailed error
});

// Fired when the client starts connecting
redisClient.on("connect", () => {
  console.log("Redis client is connecting...");
});

// Fired when the client is fully ready
redisClient.on("ready", () => {
  console.log("Redis is ready to use ✅");
});

// Fired when the client connection is closed
redisClient.on("end", () => {
  console.log("Redis connection closed ❌");
});

/**
 * Step 4: Connect to Redis
 * Always use try/catch to handle connection errors
 * Best Practice: Connect at app startup, not per request
 */
async function connectRedis() {
  try {
    await redisClient.connect();
    console.log("Redis connected successfully ✅");

    // Optional: Test connection with PING
    const pong = await redisClient.ping();
    console.log("Redis ping response:", pong); // should print "PONG"
  } catch (err) {
    console.error("Redis connection failed ❌", err);
  }
}

/**
 * Step 5: Export client and connect function
 * Allows importing in Express server file
 */
export { redisClient, connectRedis };
