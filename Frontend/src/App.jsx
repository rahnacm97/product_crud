import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ProductPage from "./pages/ProductPage";
import AddProductPage from "./pages/ProductList";

function App() {
  return (
    <Router>
      <nav className="p-4 bg-gray-600 text-white flex gap-4">
        <Link to="/products">Products</Link>
        <Link to="/add-product">Add Product</Link>
      </nav>

      <div className="p-6">
        <Routes>
          <Route path="/products" element={<ProductPage />} />
          <Route path="/add-product" element={<AddProductPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
