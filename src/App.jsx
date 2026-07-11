import "./App.scss";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ProductProvider } from "./context/ProductContext";

import Main from "./routes/Main/Main";
import SignPage from "./routes/Sign/SignPage";
import LoginPage from "./routes/Login/LoginPage";
import NotFound from "./routes/NotFound/NotFound";
import About from "./routes/About/About";
import Contact from "./routes/Contact/Contact";
import WishList from "./routes/WishList/WishList";
import Cart from "./routes/Cart/Cart";
import Catalog from "./routes/Catalog/Catalog";
import CatalogList from "./components/common/CatalogList/CatalogList";
import Account from "./routes/Account/Account";
import ProductDetail from "./routes/ProductDetail/ProductDetail";

function App() {
  return (
    <AuthProvider>
      <ProductProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />

            <Route path="/sign" element={<SignPage />} />
            <Route path="/login" element={<LoginPage />} />

            <Route path="/profile" element={<Account />} />

            <Route path="/wishlist" element={<WishList />} />
            <Route path="/cart" element={<Cart />} />

            <Route path="/catalog" element={<Catalog />}>
              <Route index element={<CatalogList />} />
            </Route>
            <Route path="/product/:id" element={<ProductDetail />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </ProductProvider>
    </AuthProvider>
  );
}

export default App;
