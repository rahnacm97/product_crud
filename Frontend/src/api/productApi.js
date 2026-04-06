import api from "./api";

export const createProduct = async (data) => {
  return await api.post(`/products`, data);
};

export const getProducts = async (search = "") => {
  return await api.get(`/products?search=${search}`);
};

export const deleteProductById = async (id) => {
  return await api.delete("/products/${id}");
};
