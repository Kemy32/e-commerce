import express from "express";
const router = express.Router();
import * as userController from "../controllers/userController.mjs";
import {
  userValidationRules,
  updateUserValidationRules,
} from "../middlewares/UserValidation.mjs";
import validationResults from "../middlewares/validationResults.mjs";

router.get("/", userController.getAllUsers);
router.get("/id/:id", userController.getUserById);
router.post(
  "/",
  userValidationRules,
  validationResults,
  userController.createUser
);

router.put(
  "/id/:id",
  updateUserValidationRules,
  validationResults,
  userController.updateUser
);

export default router;
