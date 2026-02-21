import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = axios.create({
  baseURL: "https://dummyjson.com",
});

const getProducts = () => API.get("/products");

const Products = () => {
  const [search, setSearch] = useState("");
  const { products, setProducts, cart, addToCart, removeFromCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    getProducts().then((res) => setProducts(res.data.products));
  }, [setProducts]);

  const filtered = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="container mt-4">
      <input
        type="text"
        placeholder="Search product..."
        className="form-control mb-3"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="row">
        {filtered.map((product) => (
          <div className="col-md-4 mb-4" key={product.id}>
            <div
              className="card h-100"
              onClick={() => navigate(`/product/${product.id}`)}
            >
              <img src={product.thumbnail} className="card-img-top" />
              <div className="card-body">
                <h6>{product.title}</h6>
                <p>₹{product.price}</p>
                <p>⭐ {product.rating}</p>

                {cart.some((prod) => prod.id === product.id) ? (
                  <button
                    className="btn btn-danger w-100"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFromCart(product.id);
                    }}
                  >
                    Remove from Cart
                  </button>
                ) : (
                  <button
                    className="btn btn-warning w-100"
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product);
                    }}
                  >
                    Add to Cart
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
