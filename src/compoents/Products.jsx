import { useEffect, useState } from "react";
import axios from "axios";

export default function Products() {

  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(
          "https://project-2pe1.onrender.com/products/products_get/"
        );

        setProducts(res.data);
        setMessage("");
      } catch (err) {
        console.error(err);
        setMessage("Failed to load products");
      }
    };

    fetchProducts();
  }, []);

  return (
    <div style={{ width: "600px", margin: "auto" }}>
      <h2>All Products</h2>

      {message && <p>{message}</p>}

      {products.map((p) => (
        <div 
          key={p.id}
          style={{
            padding: "10px",
            border: "1px solid gray",
            marginBottom: "10px",
          }}
        >
          <h3>{p.name}</h3>
          <p>Price: {p.price}</p>
          <p>Description: {p.description}</p>
          <img src={p.image} alt="" />
        </div>
      ))}
    </div>
  );
}
