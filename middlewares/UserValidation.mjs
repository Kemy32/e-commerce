import { body } from "express-validator";

export const userValidationRules = [
  // Define validation rules for user creation
  body("username").notEmpty().withMessage("Username is required"),
  body("email").isEmail().withMessage("Invalid email format"),
  body("password").notEmpty().withMessage("Password is required"),

  // check("username").notEmpty().withMessage("Username is required"),
  // check("email").isEmail().withMessage("Invalid email format"),
  // check("password").notEmpty().withMessage("Password is required"),
];

export const updateUserValidationRules = [
  // Define validation rules for user update
  // Optional fields for update
  body("username")
    .optional()
    .notEmpty()
    .withMessage("Username cannot be empty"),
  body("email").optional().isEmail().withMessage("Invalid email format"),
  body("password")
    .optional()
    .notEmpty()
    .withMessage("Password cannot be empty"),
];
