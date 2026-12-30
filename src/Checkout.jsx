import { useState } from "react";

function Checkout({
  cart,
  total,
  onBack,
  onOrderComplete,
  market,
}) {
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [customerDetails, setCustomerDetails] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCustomerDetails((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Currency formatting
  const formatPrice = (price) => {
    if (market === "International") {
      return `$${(price / 83).toFixed(2)}`;
    }

    return `₹${Number(price).toLocaleString("en-IN")}`;
  };

  // Demo order submission
  const handleOrder = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
  };

  // Order confirmation page
  if (orderPlaced) {
    return (
      <div className="checkout-container">
        <div className="order-success">
          <h2>🎉 Order Placed Successfully!</h2>

          <p>Thank you for choosing IndoCraft.</p>

          <p>
            This is a demo order. No real order or payment
            has been processed.
          </p>

          <h3>Order Summary</h3>

          {cart.map((item) => (
            <div className="checkout-item" key={item.id}>
              <span>
                {item.name} × {item.quantity}
              </span>

              <span>
                {formatPrice(item.price * item.quantity)}
              </span>
            </div>
          ))}

          <h3>Total: {formatPrice(total)}</h3>

          <button
            className="checkout-button"
            onClick={() => onOrderComplete(customerDetails)}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-container">

      <button
        className="back-button"
        onClick={onBack}
        type="button"
      >
        ← Back to Cart
      </button>

      <h2>Checkout</h2>

      <form onSubmit={handleOrder}>

        {/* CUSTOMER DETAILS */}

        <section className="checkout-section">

          <h3>Customer Details</h3>

          <label htmlFor="fullName">Full Name</label>

          <input
            id="fullName"
            name="fullName"
            type="text"
            placeholder="Enter your full name"
            value={customerDetails.fullName}
            onChange={handleChange}
            required
          />

          <label htmlFor="email">Email Address</label>

          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={customerDetails.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="phone">Phone Number</label>

          <div className="phone-input">

            <select defaultValue="+91" aria-label="Country code">
              <option value="+91">🇮🇳 +91</option>
              <option value="+1">🇺🇸 +1</option>
              <option value="+44">🇬🇧 +44</option>
              <option value="+61">🇦🇺 +61</option>
            </select>

            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="Enter phone number"
              value={customerDetails.phone}
              onChange={handleChange}
              required
            />

          </div>

        </section>

        {/* SHIPPING ADDRESS */}

        <section className="checkout-section">

          <h3>Shipping Address</h3>

          <label htmlFor="address">Full Address</label>

          <textarea
            id="address"
            name="address"
            placeholder="Enter your full address"
            value={customerDetails.address}
            onChange={handleChange}
            required
          />

          <label htmlFor="city">City</label>

          <input
            id="city"
            name="city"
            type="text"
            placeholder="Enter your city"
            value={customerDetails.city}
            onChange={handleChange}
            required
          />

          <label htmlFor="state">State / Province</label>

          <input
            id="state"
            name="state"
            type="text"
            placeholder="Enter state or province"
            value={customerDetails.state}
            onChange={handleChange}
            required
          />

          <div className="shipping-info">

            <h3>Shipping Information</h3>

            <p>
              🌍 IndoCraft welcomes customers from India
              and around the world.
            </p>

            <p>
              📦 Shipping availability and delivery charges
              will depend on the destination.
            </p>

            <p>
              ✨ Delivery details will be shared once the
              order process is officially available.
            </p>

          </div>

          <label htmlFor="zip">PIN / ZIP Code</label>

          <input
            id="zip"
            name="zip"
            type="text"
            placeholder="Enter PIN or ZIP code"
            value={customerDetails.zip}
            onChange={handleChange}
            required
          />

          <label htmlFor="country">Country</label>

          <select
            id="country"
            name="country"
            value={customerDetails.country}
            onChange={handleChange}
            required
          >

            <option value="" disabled>
              Select Country
            </option>

            <option value="India">India</option>
            <option value="United States">United States</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="Canada">Canada</option>
            <option value="Australia">Australia</option>
            <option value="Other">Other</option>

          </select>

        </section>

        {/* ORDER SUMMARY */}

        <section className="checkout-section">

          <h3>Order Summary</h3>

          {cart.map((item) => (
            <div className="checkout-item" key={item.id}>

              <span>
                {item.name} × {item.quantity}
              </span>

              <span>
                {formatPrice(item.price * item.quantity)}
              </span>

            </div>
          ))}

          <h3 className="checkout-total">
            Total: {formatPrice(total)}
          </h3>

        </section>

        <p className="demo-notice">
          This is a demo checkout. No real orders or payments
          will be processed.
        </p>

        <button
          type="submit"
          className="checkout-button"
        >
          Place Demo Order
        </button>

      </form>

    </div>
  );
}

export default Checkout;