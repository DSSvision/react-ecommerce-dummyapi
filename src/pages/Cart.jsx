import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cart, removeFromCart, updateQty, cartTotal } = useCart();
  const navigate = useNavigate();
  const tax = cartTotal * 0.18; // 18% GST
  const shipping = cartTotal > 1000 ? 0 : 50;
  const grandTotal = cartTotal + tax + shipping;

  return (
    <div className="container mt-4">
      <h3>Your Cart</h3>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cart.map((item) => (
          <div className="card mb-3" key={item.id}>
            <div className="card-body d-flex justify-content-between align-items-center">
              <div>
                <img src={item.thumbnail} alt="" />
              </div>
              <div>
                <h6>{item.title}</h6>
                <p>
                  ₹{item.price} x {item.qty}
                </p>
              </div>
              <div className="w-25 d-flex justify-content-evenly p-2 ">
                <button
                  onClick={() => updateQty(item.id, item.qty - 1)}
                  className="btn btn-primary h-25"
                >
                  -
                </button>
                <span className="text-center p-2">Qantity:{item.qty}</span>
                <button
                  onClick={() => updateQty(item.id, item.qty + 1)}
                  className="btn btn-primary h-25"
                >
                  +
                </button>
                <button
                  className="btn btn-danger h-25"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))
      )}

      <h4> Total: ₹{cartTotal.toFixed(2)}</h4>
      <div>
        <p>Tax: {tax.toFixed(2)}</p>
        <p>Shipping: {shipping}</p>
        <h4>Grand Total: {grandTotal.toFixed(2)} </h4>
      </div>
      <div>
        {cart.length > 0 && (
          <button className="btn btn-success" onClick={() => navigate("/buy")}>
            Buy Now
          </button>
        )}
      </div>
    </div>
  );
};
export default Cart;
