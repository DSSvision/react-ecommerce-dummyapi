import { useNavigate, useParams } from "react-router-dom";

import { useCart } from "../context/CartContext";

const ProductDetails = () => {
  const { id } = useParams();
  const { products, addToCart, cart, removeFromCart } = useCart();
  const navigate = useNavigate();

  const product = products.find((p) => p.id === Number(id));

  if (!product) return <h4>Product not found</h4>;

  return (
    <div className="container mt-2">
      <button className="btn btn-primary" onClick={() => navigate("/products")}>
        {"<-"}
      </button>
      <div className="row">
        <div className="col-md-4">
          <img src={product.thumbnail} className="img-fluid" />
        </div>
        <div className="col-md-8">
          <h3>{product.title}</h3>
          <h4>₹{product.price}</h4>
          <p>{product.description}</p>
          <div className="w-100 d-flex flexDirection-row justify-content-between">
            <p>Rating: ⭐ {product.rating}</p>
            <p>Stock: {product.stock}</p>
          </div>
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
          <div>
            <h4>Product Details</h4>
            <div>
              <p>Brand: {product.brand} </p>
              <span className="w-100 d-flex flexDirection-row justify-content-between">
                <p>Warranty Information: {product.warrantyInformation} </p>
                <p>{product.shippingInformation}</p>
              </span>
              <p>{product.availabilityStatus} </p>
              <p>{product.returnPolicy}</p>
            </div>
          </div>
          <div>
            <h4>Reviews</h4>
            {product.reviews.map((review) => (
              <div className="border p-2 m-2 rounded">
                <div className="w-100 d-flex flexDirection-row justify-content-between">
                  <p>{review.reviewerName}</p>
                  <p>{review.rating}⭐</p>
                </div>
                <div className="w-100 d-flex flexDirection-row justify-content-between">
                  <p>{review.comment}</p>
                  <p>{review.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
