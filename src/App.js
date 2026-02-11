import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Note the trailing slash - Django is strict about this!
    axios
      .get("http://127.0.0.1:8000/api/products/")
      .then((res) => {
        console.log("Data received:", res.data); // Look at your Console (F12) to see this
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setError("Could not fetch data. Check CORS or Django server.");
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading products from database...</div>;
  if (error) return <div style={{ color: "red" }}>{error}</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product Inventory</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              width: "200px",
            }}
          >
            {/* Matches 'image' field in models.py */}
            {product.image && (
              <img
                src={product.image}
                alt={product.name}
                style={{ width: "100%" }}
              />
            )}

            {/* Matches 'name' and 'sku' in models.py */}
            <h3>{product.name}</h3>
            <p>
              <small>SKU: {product.sku}</small>
            </p>

            {/* Matches 'price' and 'stock_quantity' in models.py */}
            <p>Price: ${product.price}</p>
            <p>In Stock: {product.stock_quantity}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
