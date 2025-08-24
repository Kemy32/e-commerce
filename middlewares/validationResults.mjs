import { validationResult } from "express-validator";

export default function validationResults(req, res, next) {
  const errors = validationResult(req);
  // If there are validation errors, return them
  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array(),
    });
  }
  // If no errors, proceed to the next middleware
  next();
}
