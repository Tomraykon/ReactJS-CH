import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./Layout/MainLayout";
import Hero from "./Components/Hero/Hero";
import ItemListContainer from "./Components/ItemListContainer/ItemListContainer";
import ItemDetailContainer from "./Components/ItemDetailContainer/ItemDetailContainer";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route element={<MainLayout />}>

          {/* Home */}
          <Route path="/" element={<><Hero /><ItemListContainer/> </>} />

          {/* Categories */}
          <Route path="/category/:id" element={<ItemListContainer />} />

          {/* Product Detail */}
          <Route path="/item/:productId" element={<ItemDetailContainer />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;