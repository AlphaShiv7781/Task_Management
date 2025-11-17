import "reflect-metadata";
import { DataSource } from "typeorm";
import { env } from "./env";
import { User } from "../entities/User";
import { Task } from "../entities/Task";

const commonConfig = {
  type: "postgres" as const,
  entities: [User, Task],
  logging: false,
  synchronize: true
};

export const AppDataSource = env.DATABASE_URL
  ? new DataSource({
      ...commonConfig,
      url: env.DATABASE_URL,
      ssl: {
        rejectUnauthorized: false
      }
    })
  : new DataSource({
      ...commonConfig,
      host: env.DB_HOST,
      port: env.DB_PORT,
      username: env.DB_USERNAME,
      password: env.DB_PASSWORD,
      database: env.DB_NAME
    });
