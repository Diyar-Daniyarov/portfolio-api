const express = require("express");
const profileRoutes = require("./routes/profileRoutes");

const app = express();

app.use(express.json());

app.use("/api/profiles", profileRoutes);

app.get("/", (req, res) => {
    res.send("Portfolio API is running");
});


app.use((req, res) => {
    res.status(404).json({
        error: "Route not found"
    });
});

app.use((err, req, res, next) => {
    console.error(err.message);

    const status = err.status || 500;

    res.status(status).json({
        error: status === 500
            ? "Internal Server Error"
            : err.message
    });
});

app.listen(3000, () => {
    console.log("Server is running at http://localhost:3000");
});