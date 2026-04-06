import Product from "../models/Product.js";

export const createProduct = (data) => Product.create(data);
export const getProducts = (filter) => Product.find(filter);
export const getProductById = (id) => Product.findById(id);
export const updateProduct = (id, data) => Product.findByIdAndUpdate(id, data);
export const deleteProduct = (id) => Product.findByIdAndDelete(id);
