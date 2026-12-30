import React, { useState } from "react";
import "./AdminDashboard.css";

function AdminDashboard({
  onBack,
  products,
  setProducts,
  orders = [],
  setOrders,
}) {
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [activeSection, setActiveSection] = useState("Dashboard");

  const [formData, setFormData] = useState({
    name: "",
    category: "Handicrafts",
    price: "",
    image: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.price || !formData.image.trim()) {
      alert("Please fill all required fields.");
      return;
    }

    const newProduct = {
      ...formData,
      id: editId || Date.now(),
      price: Number(formData.price),
    };

    if (editId) {
      setProducts(
        products.map((product) =>
          product.id === editId ? newProduct : product
        )
      );
      alert("Product updated successfully!");
    } else {
      setProducts([...products, newProduct]);
      alert("Product added successfully!");
    }

    resetForm();
  };

  const handleEdit = (product) => {
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      description: product.description || "",
    });

    setEditId(product.id);
    setShowForm(true);
    setActiveSection("Products");
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (confirmDelete) {
      setProducts(products.filter((product) => product.id !== id));
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      category: "Handicrafts",
      price: "",
      image: "",
      description: "",
    });

    setEditId(null);
    setShowForm(false);
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.id === orderId
          ? { ...order, status: newStatus }
          : order
      )
    );
  };

  const totalRevenue = orders
    .filter((order) => order.status === "Delivered")
    .reduce((sum, order) => sum + Number(order.total || 0), 0);

  const totalCustomers = new Set(
    orders.map((order) => order.customerEmail).filter(Boolean)
  ).size;

  return (
    <div className="admin-dashboard">
      <aside className="admin-sidebar">
        <h2>IndoCraft</h2>
        <p>Admin Panel</p>

        <nav>
          <button
            className={activeSection === "Dashboard" ? "active" : ""}
            onClick={() => {
              setActiveSection("Dashboard");
              setShowForm(false);
            }}
          >
            Dashboard
          </button>

          <button
            className={activeSection === "Products" ? "active" : ""}
            onClick={() => {
              setActiveSection("Products");
              setShowForm(false);
            }}
          >
            Products
          </button>

          <button
            className={activeSection === "Orders" ? "active" : ""}
            onClick={() => {
              setActiveSection("Orders");
              setShowForm(false);
            }}
          >
            Orders
          </button>

          <button
            onClick={() => {
              setActiveSection("Customers");
              setShowForm(false);
            }}
          >
            Customers
          </button>

          <button
            onClick={() => {
              setActiveSection("Settings");
              setShowForm(false);
            }}
          >
            Settings
          </button>
        </nav>

        <button className="back-button" onClick={onBack}>
          Back to Website
        </button>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div>
            <h1>{activeSection}</h1>
            <p>Welcome to IndoCraft Admin Panel</p>
          </div>

          <span className="admin-profile">Admin</span>
        </header>

        {activeSection === "Dashboard" && (
          <>
            <section className="admin-stats">
              <div className="stat-card">
                <h3>Total Products</h3>
                <h2>{products.length}</h2>
                <p>Products listed</p>
              </div>

              <div className="stat-card">
                <h3>Total Orders</h3>
                <h2>{orders.length}</h2>
                <p>Demo orders</p>
              </div>

              <div className="stat-card">
                <h3>Total Customers</h3>
                <h2>{totalCustomers}</h2>
                <p>Demo customers</p>
              </div>

              <div className="stat-card">
                <h3>Revenue</h3>
                <h2>₹{totalRevenue.toLocaleString("en-IN")}</h2>
                <p>Delivered demo orders</p>
              </div>
            </section>

            <section className="admin-content">
              <h2>Quick Management</h2>

              <div className="admin-actions">
                <div>
                  <h3>Manage Products</h3>
                  <p>Add, edit and remove products.</p>

                  <button
                    onClick={() => {
                      setActiveSection("Products");
                      setShowForm(true);
                    }}
                  >
                    Add New Product
                  </button>
                </div>

                <div>
                  <h3>Manage Orders</h3>
                  <p>View and update demo customer orders.</p>

                  <button onClick={() => setActiveSection("Orders")}>
                    View Orders
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {activeSection === "Products" && (
          <>
            <section className="admin-content">
              <h2>Manage Products</h2>

              {!showForm && (
                <button onClick={() => setShowForm(true)}>
                  + Add New Product
                </button>
              )}

              {showForm && (
                <>
                  <h2>{editId ? "Edit Product" : "Add New Product"}</h2>

                  <form
                    className="admin-product-form"
                    onSubmit={handleSubmit}
                  >
                    <input
                      type="text"
                      name="name"
                      placeholder="Product Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />

                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                    >
                      <option value="Handicrafts">Handicrafts</option>
                      <option value="Clothing">Clothing</option>
                      <option value="Jewellery">Jewellery</option>
                    </select>

                    <input
                      type="number"
                      name="price"
                      placeholder="Product Price"
                      min="1"
                      value={formData.price}
                      onChange={handleChange}
                      required
                    />

                    <input
                      type="text"
                      name="image"
                      placeholder="Product Image URL or path"
                      value={formData.image}
                      onChange={handleChange}
                      required
                    />

                    <textarea
                      name="description"
                      placeholder="Product Description"
                      value={formData.description}
                      onChange={handleChange}
                    />

                    <button type="submit">
                      {editId ? "Update Product" : "Add Product"}
                    </button>

                    <button type="button" onClick={resetForm}>
                      Cancel
                    </button>
                  </form>
                </>
              )}
            </section>

            <section className="admin-content">
              <h2>All Products ({products.length})</h2>

              <div className="admin-product-list">
                {products.map((product) => (
                  <div className="admin-product-card" key={product.id}>
                    <img src={product.image} alt={product.name} />

                    <div>
                      <h3>{product.name}</h3>
                      <p>{product.category}</p>
                      <p>₹{product.price}</p>

                      <button onClick={() => handleEdit(product)}>
                        Edit
                      </button>

                      <button onClick={() => handleDelete(product.id)}>
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {activeSection === "Orders" && (
          <section className="admin-content">
            <h2>All Orders ({orders.length})</h2>

            {orders.length === 0 ? (
              <p>No orders available yet.</p>
            ) : (
              <div className="admin-orders-list">
                {orders.map((order) => (
                  <div className="admin-order-card" key={order.id}>
                    <h3>Order ID: {order.id}</h3>

                    <p>
                      <strong>Date:</strong> {order.date}
                    </p>

                    <p>
                      <strong>Market:</strong> {order.market}
                    </p>

                    <h4>Products:</h4>

                    {order.products.map((item, index) => (
                      <p key={index}>
                        {item.name} — Quantity: {item.quantity}
                      </p>
                    ))}

                    <h3>
                      Total:{" "}
                      {order.market === "International" ? "$" : "₹"}
                      {order.market === "International"
                        ? (order.total / 83).toFixed(2)
                        : Number(order.total).toLocaleString("en-IN")}
                    </h3>

                    <p>
                      <strong>Status:</strong> {order.status}
                    </p>

                    <label>
                      Update Order Status:{" "}
                      <select
                        value={order.status || "Pending"}
                        onChange={(e) =>
                          updateOrderStatus(order.id, e.target.value)
                        }
                      >
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </label>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {activeSection === "Customers" && (
  <section className="admin-content">
    <h2>All Customers ({totalCustomers})</h2>

    {totalCustomers === 0 ? (
      <p>No customers available yet.</p>
    ) : (
      <div className="admin-orders-list">
        {Array.from(
          new Map(
            orders
              .filter((order) => order.customerEmail)
              .map((order) => [
                order.customerEmail,
                order,
              ])
          ).values()
        ).map((customer) => (
          <div
            className="admin-order-card"
            key={customer.customerEmail}
          >
            <h3>{customer.customerName || "N/A"}</h3>

            <p>
              <strong>Email:</strong>{" "}
              {customer.customerEmail}
            </p>

            <p>
              <strong>Phone:</strong>{" "}
              {customer.customerPhone || "N/A"}
            </p>

            <p>
              <strong>Address:</strong>{" "}
              {customer.customerAddress || "N/A"}
            </p>

            <p>
              <strong>City:</strong>{" "}
              {customer.customerCity || "N/A"}
            </p>

            <p>
              <strong>State:</strong>{" "}
              {customer.customerState || "N/A"}
            </p>

            <p>
              <strong>Country:</strong>{" "}
              {customer.customerCountry || "N/A"}
            </p>
          </div>
        ))}
      </div>
    )}
  </section>
)}

        {activeSection === "Settings" && (
          <section className="admin-content">
            <h2>Settings</h2>
            <p>Admin dashboard demo settings.</p>
          </section>
        )}
      </main>
    </div>
  );
}

export default AdminDashboard;