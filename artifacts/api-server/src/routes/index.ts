import { Router, type IRouter } from "express";
import healthRouter from "./health";
import carsRouter from "./cars";
import quotesRouter from "./quotes";
import statsRouter from "./stats";

const router: IRouter = Router();

router.use(healthRouter);
router.use(carsRouter);
router.use(quotesRouter);
router.use(statsRouter);

export default router;
