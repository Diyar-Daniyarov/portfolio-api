const express = require("express");
const pool = require("./config/db");
const profileRoutes = require("./routes/profileRoutes");

const app = express();

app.use(express.json());
app.use("/api/profiles", profileRoutes);

app.get("/", (req, res) => {
    res.send("Portfolio API is running");
});

app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    if (err.code === "23505") {
        return res.status(409).json({ error: "This email is already in use." });
    }

    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ error: "Request body contains invalid JSON." });
    }

    if (err.status >= 400 && err.status < 500) {
        return res.status(err.status).json({ error: "Invalid request." });
    }

    console.error("Unexpected server error.");
    res.status(500).json({ error: "Internal Server Error" });
});

async function startServer() {
    try {
        const result = await pool.query("SELECT current_database() AS db");

        if (result.rows[0].db !== "portfolio_db") {
            console.error("Connect to the portfolio_db database.");
            await pool.end();
            process.exitCode = 1;
            return;
        }

        console.log("Connected to portfolio_db.");
        app.listen(3000, () => {
            console.log("Server is running at http://localhost:3000");
        });
    } catch {
        console.error("Could not connect to PostgreSQL. Check your .env settings.");
        await pool.end();
        process.exitCode = 1;
    }
}

startServer();
