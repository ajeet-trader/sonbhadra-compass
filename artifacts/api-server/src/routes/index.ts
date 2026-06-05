import { Router, type IRouter } from "express";
import healthRouter from "./health";
import districtRouter from "./district";
import officialsRouter from "./officials";
import representativesRouter from "./representatives";
import projectsRouter from "./projects";
import infrastructureRouter from "./infrastructure";
import complaintsRouter from "./complaints";
import aiRouter from "./ai";
import dataSourcesRouter from "./datasources";

const router: IRouter = Router();

router.use(healthRouter);
router.use(districtRouter);
router.use(officialsRouter);
router.use(representativesRouter);
router.use(projectsRouter);
router.use(infrastructureRouter);
router.use(complaintsRouter);
router.use(aiRouter);
router.use(dataSourcesRouter);

export default router;
