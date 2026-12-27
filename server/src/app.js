import express from "express";
import { fileURLToPath } from "node:url";
import movieRoutes from "./routes/movieRoutes.js";
import logger from "./middleware/logger.js";

const app = express();

const client = fileURLToPath(new URL("../../client/", import.meta.url));

app.use(logger);
app.use(express.json());
app.use("/api/movies", movieRoutes);
app.use(express.static(client));


app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ message: "Invalid JSON" });
    }
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
});

export default app;