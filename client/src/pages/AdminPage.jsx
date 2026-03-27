import { useEffect, useMemo, useState } from 'react';
import { Search, Download } from 'lucide-react';
import { loginAdmin } from '../services/authService';
import { deleteOrder, getOrders, updateOrderStatus } from '../services/orderService';
import { exportOrdersToCsv } from '../utils/exportCsv';
import { formatCurrency } from '../utils/formatCurrency';

export default function AdminPage() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [loggedIn, setLoggedIn] = useState(Boolean(localStorage.getItem('admin_token')));
  const [error, setError] = useState('');
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState('');

  async function loadOrders() {
    try {
      const data = await getOrders();
      setOrders(data);
    } catch (err) {
      if (err?.response?.status === 401) {
        localStorage.removeItem('admin_token');
        setLoggedIn(false);
      }
    }
  }

  useEffect(() => {
    if (loggedIn) loadOrders();
  }, [loggedIn]);

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await loginAdmin(form);
      localStorage.setItem('admin_token', data.token);
      setLoggedIn(true);
      setForm({ username: '', password: '' });
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  async function handleStatus(id, status) {
    await updateOrderStatus(id, status);
    await loadOrders();
  }

  async function handleDelete(id) {
    const ok = window.confirm('এই order delete করতে চান?');
    if (!ok) return;
    await deleteOrder(id);
    await loadOrders();
  }

  const filtered = useMemo(() => {
    const term = search.toLowerCase();
    return orders.filter((order) =>
      [order.name, order.phone, order.id, order.status].some((v) => String(v).toLowerCase().includes(term))
    );
  }, [orders, search]);

  const totalRevenue = filtered.reduce((sum, item) => sum + Number(item.total || 0), 0);

  if (!loggedIn) {
    return (
      <div className="admin-shell">
        <form className="login-card" onSubmit={handleLogin}>
          <h1>Admin Login</h1>
          <p className="muted">Default username: admin | password: 123456</p>
          <input
            placeholder="Username"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <button type="submit" disabled={loading}>{loading ? 'Logging in...' : 'Login'}</button>
          {error && <p className="error-text">{error}</p>}
        </form>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-topbar">
        <div>
          <h1>Admin Dashboard</h1>
          <p className="muted">সব order এখান থেকে manage করতে পারবেন</p>
        </div>
        <div className="admin-actions">
          <button className="outline-btn" onClick={() => exportOrdersToCsv(filtered)}><Download size={18} /> Export CSV</button>
          <button className="primary-btn" onClick={() => { localStorage.removeItem('admin_token'); setLoggedIn(false); }}>Logout</button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card"><span>Total Orders</span><strong>{filtered.length}</strong></div>
        <div className="stat-card"><span>Pending</span><strong>{filtered.filter((item) => item.status === 'Pending').length}</strong></div>
        <div className="stat-card"><span>Revenue</span><strong>৳{formatCurrency(totalRevenue)}</strong></div>
      </div>

      <div className="search-row">
        <div className="search-box">
          <Search size={18} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name, phone, order ID, status" />
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Quantity</th>
              <th>Total</th>
              <th>Status</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="8" className="empty-cell">কোনো order পাওয়া যায়নি</td>
              </tr>
            ) : filtered.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>
                  <strong>{order.name}</strong>
                  <div className="small-text">{order.address}</div>
                </td>
                <td>{order.phone}</td>
                <td>{order.quantity}</td>
                <td>৳{formatCurrency(order.total)}</td>
                <td>
                  <select value={order.status} onChange={(e) => handleStatus(order.id, e.target.value)}>
                    <option>Pending</option>
                    <option>Confirmed</option>
                    <option>Shipped</option>
                    <option>Delivered</option>
                  </select>
                </td>
                <td>{new Date(order.createdAt).toLocaleString()}</td>
                <td>
                  <button className="danger-btn" onClick={() => handleDelete(order.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
