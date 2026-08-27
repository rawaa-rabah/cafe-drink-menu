import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });
  const [placed, setPlaced] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // هون بالمستقبل ممكن تربطيها بـ API حقيقي للدفع
    setPlaced(true);
    clearCart();
  };

  if (placed) {
    return (
      <div className="max-w-md mx-auto px-6 py-24 text-center">
        <CheckCircle2 size={48} className="mx-auto text-accent mb-4" />
        <h1 className="font-display text-2xl text-dark mb-2">
          Order Placed!
        </h1>
        <p className="text-muted text-sm mb-8">
          Thank you — your order has been received and is being prepared.
        </p>
        <Link
          to="/menu"
          className="inline-flex items-center gap-2 bg-dark text-cream text-sm px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
        >
          Back to Menu
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <p className="text-muted mb-6">Your cart is empty.</p>
        <Link to="/menu" className="text-accent underline">
          Explore Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10 md:py-16">
      <Link
        to="/cart"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-dark transition-colors mb-8"
      >
        <ArrowLeft size={16} />
        Back to Cart
      </Link>

      <h1 className="font-display text-3xl text-dark mb-8">Checkout</h1>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* معلومات التوصيل */}
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-muted mb-4">
            Delivery Info
          </p>
          <div className="space-y-3">
            <input
              required
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full bg-card border border-accent/30 rounded-lg px-4 py-3 text-sm outline-none focus:border-accent"
            />
            <input
              required
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              className="w-full bg-card border border-accent/30 rounded-lg px-4 py-3 text-sm outline-none focus:border-accent"
            />
            <input
              required
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Delivery Address"
              className="w-full bg-card border border-accent/30 rounded-lg px-4 py-3 text-sm outline-none focus:border-accent"
            />
          </div>
        </div>

        {/* معلومات الدفع */}
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-muted mb-4">
            Payment Info
          </p>
          <div className="space-y-3">
            <input
              required
              name="cardNumber"
              value={form.cardNumber}
              onChange={handleChange}
              placeholder="Card Number"
              maxLength={19}
              className="w-full bg-card border border-accent/30 rounded-lg px-4 py-3 text-sm outline-none focus:border-accent"
            />
            <div className="flex gap-3">
              <input
                required
                name="expiry"
                value={form.expiry}
                onChange={handleChange}
                placeholder="MM/YY"
                maxLength={5}
                className="w-1/2 bg-card border border-accent/30 rounded-lg px-4 py-3 text-sm outline-none focus:border-accent"
              />
              <input
                required
                name="cvv"
                value={form.cvv}
                onChange={handleChange}
                placeholder="CVV"
                maxLength={3}
                className="w-1/2 bg-card border border-accent/30 rounded-lg px-4 py-3 text-sm outline-none focus:border-accent"
              />
            </div>
          </div>
        </div>

        {/* ملخص الطلب */}
        <div className="bg-card rounded-xl p-5 space-y-2">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm text-muted">
              <span>{item.name} × {item.qty}</span>
              <span>${(item.price * item.qty).toFixed(2)}</span>
            </div>
          ))}
          <div className="flex justify-between pt-3 border-t border-accent/20 text-dark font-medium">
            <span>Total</span>
            <span className="text-accent">${total.toFixed(2)}</span>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-dark text-cream text-sm py-4 rounded-full hover:opacity-90 transition-opacity"
        >
          Place Order — ${total.toFixed(2)}
        </button>
      </form>
    </div>
  );
}