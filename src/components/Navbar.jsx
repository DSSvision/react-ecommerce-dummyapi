import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { cart } = useCart();
  const { user, login, logout } = useAuth();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">
          BuySphere
        </Link>

        <div>
          <Link className="btn btn-outline-light me-2" to="/products">
            Products
          </Link>

          <Link className="btn btn-warning me-2" to="/cart">
            Cart ({cart.length})
          </Link>

          {user ? (
            <>
              <span className="text-white me-2">Welcome {user.name}</span>
              <button className="btn btn-danger" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <button className="btn btn-success" onClick={login}>
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
