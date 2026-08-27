import { Link } from "react-router-dom";
import { AtSign, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark text-cream mt-20">
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <p className="font-display text-2xl mb-3">Café</p>
          <p className="text-cream/60 text-sm leading-relaxed max-w-xs">
            Crafted drinks, made with care. A moment of calm in every cup.
          </p>
        </div>

        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-cream/50 mb-4">
            Explore
          </p>
          <div className="flex flex-col gap-2 text-sm">
            <Link to="/menu" className="text-cream/80 hover:text-cream transition-colors">
              Menu
            </Link>
            <Link to="/find-my-drink" className="text-cream/80 hover:text-cream transition-colors">
              Find My Drink
            </Link>
            <Link to="/build-your-own" className="text-cream/80 hover:text-cream transition-colors">
              Build Your Own
            </Link>
          </div>
        </div>

        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-cream/50 mb-4">
            Visit Us
          </p>
          <div className="flex flex-col gap-3 text-sm text-cream/80">
            <div className="flex items-center gap-2">
              <MapPin size={14} className="text-accent" />
              Nablus, Palestine
            </div>
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-accent" />
              8:00 AM — 11:00 PM
            </div>
            <div className="flex items-center gap-2">
              <AtSign size={14} className="text-accent" />
              @cafe
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-cream/10 py-5 text-center text-xs text-cream/40">
        © 2026 Café. All rights reserved.
      </div>
    </footer>
  );
}