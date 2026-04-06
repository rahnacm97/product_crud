import * as service from "../service/productService.js";

export const create = async (req, res) => {
  const product = await service.addProducts(req.body);
  res.status(200).json(product);
};
export const getAll = async (req, res) => {
  const products = await service.fetchProducts(req.query);
  res.status(200).json(products);
};
export const remove = async (req, res) => {
  await service.deleteProduct(req.params.id);
  res.json({ message: "deleted successfully" });
};
export const update = async (req, res) => {
  const updated = await service.editProduct(req.params.id, req.body);
  res.status(200).json(updated);
};
