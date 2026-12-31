require("dotenv").config({ quiet: true });

const { Pool } = require("pg");
const pool = new Pool({ connectionTimeoutMillis: 5000 });

pool.on("error", () => {
    console.error("Unexpected PostgreSQL connection error.");
});

module.exports = pool;
