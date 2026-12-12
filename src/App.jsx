import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import MainLayout from "./Layout/MainLayout";
import Hero from "./Components/Hero/Hero";
import ItemListContainer from "./Components/ItemListContainer/ItemListContainer";
import ItemDetailContainer from "./Components/ItemDetailContainer/ItemDetailContainer";
import Cart from "./Components/Cart/Cart";
import Register from "./Components/Register/Register";
import Login from "./Components/Login/Login";
import Checkout from "./Components/Checkout/Checkout";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<MainLayout />}>

              {/* Home */}
              <Route
                path="/"
                element={<><Hero /><ItemListContainer /></>}
              />

              {/* Categories */}
              <Route
                path="/category/:id"
                element={<ItemListContainer />}
              />

              {/* Product Detail */}
              <Route
                path="/item/:productId"
                element={<ItemDetailContainer />}
              />

              {/* Shopping Cart */}
              <Route
                path="/cart"
                element={<Cart />}
              />

              <Route
                path="/register"
                element={<Register />}
              />

              <Route
                path="/login"
                element={<Login />}
              />

              {/* Checkout */}
              <Route
                path="/checkout"
                element={<Checkout />}
              />

            </Route>
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;