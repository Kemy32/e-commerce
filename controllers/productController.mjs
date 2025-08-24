import Product from "../models/Product.mjs";

export async function getAllProducts(req, res) {
  try {
    const products = await Product.find();
    if (!products || products.length === 0) {
      return res.status(404).json({ message: "No products found" });
    }
    return res.status(200).json(products);
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
}

export async function getProductById(req, res) {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);
    return res.status(200).json(product);
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
}

export async function createProduct(req, res) {
  try {
    // productData = name, price, stock, category, description
    const { name, price, stock, category, description } = req.body;
    const product = new Product({ name, price, stock, category, description });
    await product.save();
    return res.status(201).json(product);
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
}

export async function updateProduct(req, res) {
  try {
    const { id } = req.params;
    const { name, price, stock, category, description } = req.body;
    const product = await Product.findByIdAndUpdate(
      id,
      {
        name,
        price,
        stock,
        category,
        description,
      },
      {
        new: true,
      }
    );

    return res.status(200).json(product);
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
}

export async function replaceProduct(req, res) {
  try {
    const { id } = req.params;
    const { name, price, stock, category, description } = req.body;
    const product = await Product.findByIdAndReplace(
      id,
      {
        name,
        price,
        stock,
        category,
        description,
      },
      {
        new: true,
      }
    );
    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }
    return res.status(200).json(product);
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
}

export async function deleteProduct(req, res) {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);

    return res.status(200).json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
}
