import express from "express";
import * as orderController from "../controllers/orderController.mjs";
import { createOrderValidationRules } from "../middlewares/OrderValidation.mjs";
import validationResults from "../middlewares/validationResults.mjs";

const router = express.Router();

router.get("/", orderController.getAllOrders);
router.get("/id/:id", orderController.getOrderById);
router.post(
  "/",
  createOrderValidationRules,
  validationResults,
  orderController.createOrder
);
router.put("/id/:id", orderController.updateOrder);
router.delete("/id/:id", orderController.deleteOrder);

export default router;
