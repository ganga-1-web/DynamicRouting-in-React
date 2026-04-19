import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Loader from "./loading/Loader";
const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load product");
        setLoading(false);
      });
  }, [id]);
  if (loading) return <Loader />;
  if (error) return <h2>{error}</h2>;
  return (
    <div className="container">
      <h2>{product.title}</h2>
      <img src={product.image} alt="" className="details-img" />
      <p><strong>Price:</strong> ₹ {product.price}</p>
      <p>{product.description}</p>
      <p>⭐ {product.rating.rate}</p>
      <Link to="/">
        <button className="btn">Back</button>
      </Link>
    </div>
  );
};
export default ProductDetails;