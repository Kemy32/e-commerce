import { body, check } from "express-validator";
import Product from "../models/Product.mjs";

export const productValidationRules = [
  // alternative to the notEmpty() | isString() method:
  // check("name").custom(async (value, { req }) => {
  // if (!value || typeof value !== "string") {
  //   throw new Error("Product name is required and must be a string");}
  body("name")
    .notEmpty()
    .withMessage("Product name is required and must be a string"),
  body("price")
    .isNumeric()
    .withMessage("Price is required and must be a number"),
  body("stock")
    .isInt({ min: 0 })
    .withMessage("Stock must be a number bigger than or equal to 0"),
  body("category")
    .isString()
    .trim()
    .isLength({ min: 1 })
    .withMessage("Category is required and must be a string"),
  body("description")
    .optional()
    .isString()
    .withMessage("Description must be a string"),
];

export const productIdValidationRules = [
  // value here is the product ID
  check("id")
    .isMongoId()
    .custom(async (value, { req }) => {
      try {
        const product = await Product.findById(value);
        // console.log("Validating product ID:", value);

        if (!product) {
          throw new Error("Product not found!");
        }
      } catch (error) {
        throw new Error(error.message);
      }
    }),
];

export const updateProductValidationRules = [
  check("name")
    .optional()
    .isString()
    .withMessage("Product name must be a string"),
  check("price").optional().isNumeric().withMessage("Price must be a number"),
  check("stock")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Stock must be a number bigger than or equal to 0"),
  check("category")
    .optional()
    .isString()
    .trim()
    .isLength({ min: 1 })
    .withMessage("Category must be a string"),
  check("description")
    .optional()
    .isString()
    .withMessage("Description must be a string"),
];
