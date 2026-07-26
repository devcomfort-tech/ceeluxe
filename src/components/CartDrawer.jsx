import useCartStore from "../store/cartStore";
import "../styles/cartDrawer.css";

function CartDrawer({ isOpen, onClose }) {
  const cart = useCartStore((state) => state.cart);
  const addToCart = useCartStore((state) => state.addToCart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const deleteItem = useCartStore((state) => state.deleteItem);
  const clearCart = useCartStore((state) => state.clearCart);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shippingFee = cart.length > 0 ? 45 : 0;
  const total = subtotal + shippingFee;

  if (!isOpen) return null;

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div
        className="cart-drawer"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="cart-header">
          <h2>Shopping Cart</h2>

          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* Empty Cart */}
        {cart.length === 0 ? (
          <p className="empty-cart">
            As dis cart empty so, you like am?
            <br />
            <br />
            Kindly Add to Cart!
          </p>
        ) : (
          <>
            {/* Cart Items */}
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="cart-item-image"
                  />

                  <div className="cart-item-details">
                    <h4>{item.title}</h4>

                    <button
                      className="remove-item"
                      onClick={() => deleteItem(item.id)}
                    >
                      Remove item
                    </button>

                    <div className="item-price">
                      <span className="current-price">
                        ${item.price.toFixed(2)}
                      </span>

                      <span className="old-price">
                        ${(item.price + 15).toFixed(2)}
                      </span>
                    </div>

                    <div className="quantity-wrapper">
                      <span className="qty-label">Qty:</span>

                      <div className="quantity-controls">
                        <button
                          onClick={() => removeFromCart(item.id)}
                        >
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() => addToCart(item)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="cart-summary">
              <h3>SUMMARY</h3>

              <div className="summary-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="summary-row">
                <span>Shipping Fee</span>
                <span>${shippingFee.toFixed(2)}</span>
              </div>

              <div className="summary-row total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <button className="checkout-btn">
                Proceed to Checkout
              </button>

              <button
                className="clear-cart-btn"
                onClick={clearCart}
              >
                Clear Cart
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CartDrawer;