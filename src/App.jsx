import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import DrinkDetails from "./pages/DrinkDetails";
import FindMyDrink from "./pages/FindMyDrink";
import BuildYourOwn from "./pages/BuildYourOwn";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div className="bg-cream min-h-screen text-dark font-body">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/drink/:id" element={<DrinkDetails />} />
            <Route path="/find-my-drink" element={<FindMyDrink />} />
            <Route path="/build-your-own" element={<BuildYourOwn />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;