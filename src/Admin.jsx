
import "./Admin.css";

function Admin() {
  return (
    <div className="admin-dashboard">
      <aside className="admin-sidebar">
        <h2>KIVU TASTE</h2>
        <p>ADMIN PANEL</p>

        <nav>
          <a href="#overview">Dashboard</a>
          <a href="#orders">Orders</a>
          <a href="#reservations">Reservations</a>
          <a href="#menu">Menu Management</a>
          <a href="#settings">Settings</a>
        </nav>

        <a href="/">Back to Website</a>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div>
            <h1>Dashboard Overview</h1>
            <p>Welcome to Kivu Taste Admin Panel</p>
          </div>
          <span>Administrator</span>
        </header>

        <section className="admin-stats" id="overview">
          <div className="admin-card">
            <h3>Total Orders</h3>
            <strong>0</strong>
            <p>Customer orders</p>
          </div>

          <div className="admin-card">
            <h3>Reservations</h3>
            <strong>0</strong>
            <p>Table bookings</p>
          </div>

          <div className="admin-card">
            <h3>Total Sales</h3>
            <strong>0 RWF</strong>
            <p>Sales overview</p>
          </div>

          <div className="admin-card">
            <h3>Menu Items</h3>
            <strong>3</strong>
            <p>Available demo meals</p>
          </div>
        </section>

        <section className="admin-panel" id="orders">
          <h2>Recent Orders</h2>
          <p>No orders available yet.</p>
        </section>

        <section className="admin-panel" id="reservations">
          <h2>Recent Reservations</h2>
          <p>No reservations available yet.</p>
        </section>

        <section className="admin-panel" id="menu">
          <h2>Menu Management</h2>
          <p>Manage restaurant meals and prices here.</p>
        </section>

        <footer className="admin-footer">
          Kivu Taste Demo Dashboard | Developed by
          NZAYIKORERA BIENFAIT
        </footer>
      </main>
    </div>
  );
}

export default Admin;
