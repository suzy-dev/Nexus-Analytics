import express from "express";
import DashboardController from "../controllers/dashboard.controller.js";

const router = express.Router();

router.get("/top-categories", DashboardController.getTopCategories);

export default router;

