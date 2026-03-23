// hier zet ik express op en voeg ik alle routes toe

import express from "express";
import "dotenv/config";
import usersRouter from "./routes/users.js";
import hostsRouter from "./routes/hosts.js";
import propertiesRouter from "./routes/properties.js";
import bookingsRouter from "./routes/bookings.js";
import reviewsRouter from "./routes/reviews.js";
import authRouter from "./routes/auth.js";
import loggerMiddleware from "./middleware/logger.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

// zodat express json begrijpt
app.use(express.json());

// log elke request
app.use(loggerMiddleware);

// alle routes
app.use("/", authRouter);
app.use("/users", usersRouter);
app.use("/hosts", hostsRouter);
app.use("/properties", propertiesRouter);
app.use("/bookings", bookingsRouter);
app.use("/reviews", reviewsRouter);

// vang alle fouten op
app.use(errorHandler);

export default app;
