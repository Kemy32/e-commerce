import express from "express";
import * as productController from "../controllers/productController.mjs";
import {
  productValidationRules,
  productIdValidationRules,
} from "../middlewares/ProductValidation.mjs";
import validationResults from "../middlewares/validationResults.mjs";
// import { check } from "express-validator";
// import Product from "../models/Product.mjs";

const router = express.Router();

router.get("/", productController.getAllProducts);
router.get(
  "/id/:id",
  productIdValidationRules,
  validationResults,
  productController.getProductById
);
router.post(
  "/",
  productValidationRules,
  validationResults,
  productController.createProduct
);
router.put(
  "/id/:id",
  productValidationRules,
  validationResults,
  productController.updateProduct
);

router.delete("/id/:id", productController.deleteProduct);

export default router;
