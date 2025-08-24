import { check } from "express-validator";

export const createOrderValidationRules = [
  check("userId")
    .isMongoId()
    .withMessage("User ID must be a valid MongoDB ObjectId"),
  check("products").isArray().withMessage("Products must be an array"),
  check("products.*.product")
    .isMongoId()
    .withMessage("Each product must be a valid MongoDB ObjectId"),
  check("products.*.quantity")
    .isInt({ gt: 0 })
    .withMessage("Each product quantity must be a positive integer"),
  //   check("totalPrice")
  //     .isInt({ gt: 0 })
  //     .withMessage("Total price must be a positive integer"),
  //   check("status").isIn(["pending", "shipped", "delivered", "cancelled"]),
];

// export async function validateOrderUser(req, res, next) {
//     try {
//         const userId = req.body.userId;
//         if (!userId) {
//         return res.status(400).json({ message: "User ID is required" });
//         }
//         // Here you would typically check if the user exists in your database
//         // For example:
//         // const user = await User.findById(userId);
//         // if (!user) {
//         //   return res.status(404).json({ message: "User not found" });
//         // }
//         next();
//     } catch (error) {
//         res.status(500).json({ message: "Error validating user", error: error.message });
//     }
// }
