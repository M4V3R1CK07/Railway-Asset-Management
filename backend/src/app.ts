import express, { Express } from "express";
import locationRoutes from "./routes/location.routes.js";
import assetRoutes from "./routes/asset.routes.js";
import userRoutes from "./routes/user.routes.js";
import maintenanceRoutes from "./routes/maintenance.routes.js";
import sensorReadingRoutes from "./routes/sensor-reading.routes.js";
import predictionRoutes from "./routes/prediction.routes.js";
import authRoutes from "./routes/auth.routes.js";
import auditLogRoutes from "./routes/audit-log.routes.js";

import { errorHandler } from "./middlewares/error.middleware.js";
import { notFoundHandler } from "./middlewares/notFound.middleware.js";


const app: Express = express();

// Built-in middleware
app.use(express.json());

// Health Check Route
app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "🚆 Railway Asset Management API is running",
  });
});

app.use("/api/v1/locations", locationRoutes);
app.use("/api/v1/assets", assetRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/maintenance", maintenanceRoutes);
app.use("/api/v1/sensor-readings", sensorReadingRoutes);
app.use("/api/v1/predictions", predictionRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/audit-logs", auditLogRoutes);

app.use(notFoundHandler);

app.use(errorHandler);


export default app;