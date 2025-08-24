import Order from "../models/Order.mjs";
import Product from "../models/Product.mjs";

export async function getAllOrders(req, res) {
  try {
    const orders = await Order.find();
    res.status(200).json(orders);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching orders", error: error.message });
  }
}

export async function getOrderById(req, res) {
  try {
  } catch (error) {}
}
export async function createOrder(req, res) {
  try {
    const { userId, products } = req.body;
    let totalPrice = 0;

    for (const item of products) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      if (product.stock < item.quantity) {
        return res
          .status(400)
          .json({ message: `Insufficient stock for product ${product.name}` });
      }
      totalPrice += product.price * item.quantity;
      await Product.findByIdAndUpdate(item.product, {
        stock: product.stock - item.quantity,
      });
    }
    const newOrder = new Order({
      user: userId,
      products: products,
      totalPrice: totalPrice,
    });
    await newOrder.save();
    return res.status(201).json(newOrder);
  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
}
export async function updateOrder(req, res) {}
export async function deleteOrder(req, res) {}
