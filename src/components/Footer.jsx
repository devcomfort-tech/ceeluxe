import { Link } from "react-router-dom";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
        <div className="footer-logo">
            <Link to="/" className="footer-logo-text">
                CeeLuxe
            </Link>
        </div>

      <div className="footer-content">
        {/* Newsletter */}
        <div className="newsletter">
          <h3>New here?</h3>

          <p>
            Subscribe to our newsletter to get updates on our latest offers!
          </p>

          <form className="newsletter-form">
            <input
              type="email"
              placeholder="Email address"
              required
            />

            <button type="submit">
              Subscribe
            </button>
          </form>
        </div>

        {/* Categories */}
        <div className="footer-column">
          <h3>Categories</h3>

          <Link to="/electronics">Electronics</Link>
          <Link to="/health-beauty">Health & Beauty</Link>
          <Link to="/home-office">Home & Office</Link>
          <Link to="/computing">Computing</Link>
        </div>

        {/* Company */}
        <div className="footer-column">
          <h3>Company</h3>

          <Link to="/about">About</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/refunds">Refunds</Link>
          <Link to="/shipping">Shipping</Link>
        </div>

        {/* Support */}
        <div className="footer-column">
          <h3>Support</h3>

          <Link to="/support">Help Center</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/returns">Returns</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;