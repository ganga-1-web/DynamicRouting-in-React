import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "./loading/Loader";
const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load products");
        setLoading(false);
      });
  }, []);
  if (loading) return <Loader />;
  if (error) return <h2>{error}</h2>;

  return (
    <div className="container">
      <h2>Products</h2>

      <div className="grid">
        {products.map((p) => (
          <div className="card" key={p.id}>
            <img src={p.image} alt="" />
            <h4>{p.title}</h4>
            <p>₹ {p.price}</p>

            <Link to={`/product/${p.id}`}>
              <button className="btn">View</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;