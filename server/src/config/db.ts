
import { Pool } from "pg";

export const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000,
});

export const connectDatabase = async () => {
    try {
        const result = await pool.query("SELECT NOW()");

        console.log("Neon PostgreSQL connected!");
        console.log("Database time:", result.rows[0].now);
    } catch (error) {
        console.error("Neon connection failed:", error);
        throw error;
    }
};
