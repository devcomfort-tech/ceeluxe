import { Link } from "react-router-dom";
import { Search, User, ShoppingCart } from "lucide-react";
import useCartStore from "../store/cartStore";
import CartDrawer from "./CartDrawer";
import { useState } from "react";
import "../styles/header.css";

function Header({ searchTerm, setSearchTerm }) {
  const cart = useCartStore((state) => state.cart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
  <>
    <header className="header">
      {/* Logo */}
      <Link to="/" className="logo">
        CeeLuxe
      </Link>

      {/* Navigation */}
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/trending">Trending</Link>
        <Link to="/electronics">Electronics</Link>
        <Link to="/health-beauty">Health & Beauty</Link>
        <Link to="/home-office">Home & Office</Link>
        <Link to="/computing">Computing</Link>
      </nav>

      {/* Right Icons */}
      <div className="header-icons">
        <>
          <button
            className="icon-btn"
            aria-label="Search"
            onClick={() => setShowSearch(!showSearch)}
          >
            <Search size={20} />
          </button>
        
        {showSearch && (
          <input
            type="text"
            className="search-input"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          /> 
        )}
        </>

        <button className="icon-btn" aria-label="Profile">
          <User size={20} />
        </button>

        <button
          className="icon-btn cart-icon"
          aria-label="Shopping Cart"
          onClick={() => setIsCartOpen(true)}
        >
          <ShoppingCart size={20} />

          {totalItems > 0 && (
            <span className="cart-badge">
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </header>

    <CartDrawer
      isOpen={isCartOpen}
      onClose={() => setIsCartOpen(false)}
    />
  </>
);
}
export default Header;