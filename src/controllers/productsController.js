import { Product } from '../models/product.js';

export const getAllProducts = async (req, res) => {
  const product = await Product.find();
  res.status(200).json(product);
};
