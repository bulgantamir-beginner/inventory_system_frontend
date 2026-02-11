import React, { useState, useEffect } from "react";
import { getProducts, createProduct, deleteProduct } from "./api";

const ProductApp = () => {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    sku: "",
    description: "",
    price: "",
    stock_quantity: 0,
  });
  const [image, setImage] = useState(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const res = await getProducts();
    setProducts(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));
    if (image) data.append("image", image);

    try {
      await createProduct(data);
      loadProducts(); // Refresh list
      alert("Product added successfully!");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Inventory Management</h2>

      {/* Form Section */}
      <form
        onSubmit={handleSubmit}
        style={{
          marginBottom: "40px",
          display: "flex",
          flexDirection: "column",
          width: "300px",
          gap: "10px",
        }}
      >
        <input
          placeholder="Name"
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
        <input
          placeholder="SKU"
          onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
        />
        <input
          type="number"
          placeholder="Price"
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Stock"
          onChange={(e) =>
            setFormData({ ...formData, stock_quantity: e.target.value })
          }
        />
        <textarea
          placeholder="Description"
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
        />
        <input type="file" onChange={(e) => setImage(e.target.files[0])} />
        <button
          type="submit"
          style={{
            backgroundColor: "#28a745",
            color: "white",
            padding: "10px",
          }}
        >
          Add Product
        </button>
      </form>

      {/* List Section */}
      <table
        border="1"
        cellPadding="10"
        style={{ width: "100%", borderCollapse: "collapse" }}
      >
        <thead>
          <tr>
            <th>Image</th>
            <th>Name (SKU)</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>
                {p.image && <img src={p.image} alt={p.name} width="50" />}
              </td>
              <td>
                {p.name} ({p.sku})
              </td>
              <td>${p.price}</td>
              <td>{p.stock_quantity}</td>
              <td>
                <button
                  onClick={() => deleteProduct(p.id).then(loadProducts)}
                  style={{ color: "red" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductApp;
