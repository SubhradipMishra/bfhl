import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import bfhlRouter from "./routes/bfhl.route";
import healthRouter from "./routes/health.routes";
import errorHandler from "./middlewares/errror.middleware";



const app = express();

app.use(express.json());
app.use(helmet());

app.use(
  rateLimit({
    windowMs: 60 * 1000,
    max: 100
  })
);

app.use("/bfhl", bfhlRouter);
app.use("/health", healthRouter);

app.use(errorHandler);

export default app;
