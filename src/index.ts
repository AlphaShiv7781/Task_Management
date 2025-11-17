import "reflect-metadata";
import { AppDataSource } from "./config/data-source";
import { env } from "./config/env";
import app from "./app";

const start = async () => {
  try {
    await AppDataSource.initialize();
    console.log("📦 Data source initialized");

    app.listen(env.PORT, () => {
      console.log(`🚀 Server running on http://localhost:${env.PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server", err);
    process.exit(1);
  }
};

start();
