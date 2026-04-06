import * as repo from "../repository/productRepo.js";

export const addProducts = async (data) => {
  return await repo.createProduct(data);
};
export const fetchProducts = async (query) => {
  let filter = {};
  if (query.search) {
    filter.name = { $regex: query.search, $options: "i" };
  }
  if (query.minPrice && query.maxPrice) {
    filter.price = { $gte: query.minPrice, $lte: query.maxPrice };
  }
  return await repo.getProducts(filter);
};
export const editProduct = async (id, data) => {
  return await repo.updateProduct(id, data);
};
export const deleteProduct = async (id) => {
  return await repo.deleteProduct(id);
};
