import axios from "axios";

const API_URL = "http://localhost:8000/api/products/"; // Adjust to your Django port

export const getProducts = () => axios.get(API_URL);

export const createProduct = (formData) => {
  return axios.post(API_URL, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const updateProduct = (id, formData) => {
  return axios.put(`${API_URL}${id}/`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const deleteProduct = (id) => axios.delete(`${API_URL}${id}/`);
