
import express from "express";
import session from "express-session";
import SQLiteStoreFactory from "connect-sqlite3";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import path from "node:path";
import { fileURLToPath } from "node:url";

import authRoutes from "./routes/auth.routes.js";

const app = express();
const SQLiteStore = SQLiteStoreFactory(session);

const isProduction = process.env.NODE_ENV === "production";

const currentDir = path.dirname(fileURLToPath(import.meta.url));

if (isProduction) {
    app.set("trust proxy", 1);
}

app.disable("x-powered-by");

app.use(helmet());

app.use(express.json({ limit: "10kb" }));

app.use(
    session({
        name: "fb.sid",
        secret: process.env.SESSION_SECRET,
        store: new SQLiteStore({
            db: "sessions.sqlite",
            dir: path.resolve(currentDir, "../data"),
            table: "sessions",
            concurrentDB: true,
        }),
        resave: false,
        saveUninitialized: false,
        rolling: true,
        cookie: {
            httpOnly: true,
            secure: isProduction,
            sameSite: "lax",
            path: "/",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        },
    })
);

app.use("/api/auth", authRoutes);

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API endpoint not found",
    });
});

export default app;
