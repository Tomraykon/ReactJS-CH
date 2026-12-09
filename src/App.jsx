import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import MainLayout from "./Layout/MainLayout";
import Hero from "./Components/Hero/Hero";
import ItemListContainer from "./Components/ItemListContainer/ItemListContainer";
import ItemDetailContainer from "./Components/ItemDetailContainer/ItemDetailContainer";
import Cart from "./Components/Cart/Cart";

function App() {
  return (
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

          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;