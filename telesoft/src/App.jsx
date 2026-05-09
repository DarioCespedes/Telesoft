import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProductsPage from "./pages/ProductsPage";
import CategoriesPage from "./pages/Categoriespage";
import SuppliersPage from "./pages/Supplierspage";
import SalesPage from "./pages/SalesPage";
import LoginPage from "./pages/LoginPage";
import ProtectedRoute from "./componentes/ProtectedRoute";
import SalesHistoryPage from "./pages/SalesHistoryPage"

function App() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <BrowserRouter>
      <Routes>

        {/* 👉 ROOT */}
        <Route path="/" element={
          user ? <Navigate to="/products" /> : <Navigate to="/login" />
        } />

        {/* 🔐 LOGIN */}
        <Route path="/login" element={<LoginPage />} />

        {/* 🔒 PROTEGIDAS */}
        <Route path="/products" element={
          <ProtectedRoute>
            <ProductsPage />
          </ProtectedRoute>
        } />

        <Route path="/categories" element={
          <ProtectedRoute>
            <CategoriesPage />
          </ProtectedRoute>
        } />

        <Route path="/suppliers" element={
          <ProtectedRoute>
            <SuppliersPage />
          </ProtectedRoute>
        } />

        <Route path="/sales" element={
          <ProtectedRoute>
            <SalesPage />
          </ProtectedRoute>
        } />

        <Route path="/historysales" element={
          <ProtectedRoute>
            < SalesHistoryPage />
          </ProtectedRoute>
        } />

      </Routes>
    </BrowserRouter>
  );
}

export default App;