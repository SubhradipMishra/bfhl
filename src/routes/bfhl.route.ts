import { Router } from "express";
import { handleBFHL } from "../controllers/bfhl.controller";

const bfhlRouter = Router();
bfhlRouter.post("/", handleBFHL);

export default bfhlRouter;
