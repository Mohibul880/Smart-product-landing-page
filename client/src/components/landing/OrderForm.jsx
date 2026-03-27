import { useMemo, useState } from 'react';
import { createOrder } from '../../services/orderService';
import { formatCurrency } from '../../utils/formatCurrency';

export default function OrderForm() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    quantity: 1,
    note: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const subtotal = useMemo(() => Number(form.quantity || 1) * 1490, [form.quantity]);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      await createOrder({
        ...form,
        productName: 'Smart Mini Blender',
        unitPrice: 1490,
      });
      setMessage('অর্ডার সফলভাবে submit হয়েছে।');
      setForm({ name: '', phone: '', address: '', quantity: 1, note: '' });
    } catch (error) {
      setMessage(error?.response?.data?.message || 'Order submit failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="order" className="section-block gray-bg">
      <div className="container order-grid">
        <div className="order-card">
          <h2>Place Your Order</h2>
          <form onSubmit={handleSubmit} className="order-form">
            <input placeholder="আপনার নাম" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input placeholder="ফোন নম্বর" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <textarea placeholder="সম্পূর্ণ ঠিকানা" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
            <input type="number" min="1" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
            <textarea placeholder="অতিরিক্ত নোট (optional)" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
            <button className="primary-btn" type="submit" disabled={loading}>{loading ? 'Submitting...' : 'Confirm Order'}</button>
          </form>
          {message && <p className="success-text">{message}</p>}
        </div>

        <div className="summary-card">
          <h3>Order Summary</h3>
          <div className="summary-row"><span>Product</span><strong>Smart Mini Blender</strong></div>
          <div className="summary-row"><span>Unit Price</span><strong>৳1,490</strong></div>
          <div className="summary-row"><span>Quantity</span><strong>{form.quantity || 1}</strong></div>
          <div className="summary-row"><span>Delivery</span><strong>ঢাকার ভিতরে 60 টাকা, বাইরে 120 টাকা</strong></div>
          <div className="summary-total"><span>Subtotal</span><strong>৳{formatCurrency(subtotal)}</strong></div>
        </div>
      </div>
    </section>
  );
}
