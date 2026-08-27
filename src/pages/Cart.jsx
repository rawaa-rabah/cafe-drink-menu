import { Link, useNavigate } from "react-router-dom";
import { Trash2, Minus, Plus, ArrowLeft } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { items, removeFromCart, updateQty, total } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <p className="text-muted mb-6">Your cart is empty.</p>
        <Link
          to="/menu"
          className="inline-flex items-center gap-2 bg-dark text-cream text-sm px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
        >
          Explore Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10 md:py-16">
      <Link
        to="/menu"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-dark transition-colors mb-8"
      >
        <ArrowLeft size={16} />
        Continue Shopping
      </Link>

      <h1 className="font-display text-3xl text-dark mb-8">Your Cart</h1>

      <div className="space-y-5 mb-10">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 bg-card rounded-xl p-4"
          >
            <div className="w-16 h-16 rounded-lg overflow-hidden bg-accent/20 flex-shrink-0">
              {item.image && (
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              )}
            </div>

            <div className="flex-1">
              <p className="text-sm font-medium text-dark">{item.name}</p>
              <p className="text-xs text-muted">${item.price.toFixed(2)}</p>
              {item.note && (
  <p className="text-xs text-accent mt-1 italic">"{item.note}"</p>
)}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQty(item.id, item.qty - 1)}
                className="w-7 h-7 rounded-full border border-accent/40 flex items-center justify-center text-muted hover:text-dark"
              >
                <Minus size={12} />
              </button>
              <span className="text-sm w-4 text-center">{item.qty}</span>
              <button
                onClick={() => updateQty(item.id, item.qty + 1)}
                className="w-7 h-7 rounded-full border border-accent/40 flex items-center justify-center text-muted hover:text-dark"
              >
                <Plus size={12} />
              </button>
            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              className="text-muted hover:text-red-600 transition-colors ml-2"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-accent/20 pt-6">
        <span className="text-muted text-sm">Total</span>
        <span className="text-2xl font-medium text-accent">
          ${total.toFixed(2)}
        </span>
      </div>

      <button
        onClick={() => navigate("/checkout")}
        className="w-full mt-8 bg-dark text-cream text-sm py-4 rounded-full hover:opacity-90 transition-opacity"
      >
        Proceed to Checkout
      </button>
    </div>
  );
}