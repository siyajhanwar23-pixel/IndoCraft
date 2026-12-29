import React from "react";
import "./AdminDashboard.css";

function AdminDashboard({ onBack }) {
  return (
    <div className="admin-dashboard">

      <aside className="admin-sidebar">
        <h2>IndoCraft</h2>
        <p>Admin Panel</p>

        <nav>
          <button className="active">Dashboard</button>
          <button>Products</button>
          <button>Orders</button>
          <button>Customers</button>
          <button>Settings</button>
        </nav>

        <button className="back-button" onClick={onBack}>
          Back to Website
        </button>
      </aside>

      <main className="admin-main">

        <header className="admin-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome to IndoCraft Admin Panel</p>
          </div>

          <span className="admin-profile">Admin</span>
        </header>

        <section className="admin-stats">

          <div className="stat-card">
            <h3>Total Products</h3>
            <h2>6</h2>
            <p>Products listed</p>
          </div>

          <div className="stat-card">
            <h3>Total Orders</h3>
            <h2>0</h2>
            <p>Demo orders</p>
          </div>

          <div className="stat-card">
            <h3>Total Customers</h3>
            <h2>0</h2>
            <p>Registered customers</p>
          </div>

          <div className="stat-card">
            <h3>Revenue</h3>
            <h2>₹0</h2>
            <p>Demo statistics</p>
          </div>

        </section>

        <section className="admin-content">
          <h2>Quick Management</h2>

          <div className="admin-actions">
            <div>
              <h3>Manage Products</h3>
              <p>Add, edit and remove products.</p>
              <button>Manage Products</button>
            </div>

            <div>
              <h3>Manage Orders</h3>
              <p>View and manage customer orders.</p>
              <button>View Orders</button>
            </div>
          </div>
        </section>

      </main>

    </div>
  );
}

export default AdminDashboard;