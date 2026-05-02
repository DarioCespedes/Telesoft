import { useEffect, useState } from "react";
import ProductForm from "../componentes/ProductForm";
import ProductList from "../componentes/ProductList";
import Navbar from "../componentes/Navbar";


function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);

  const API = "http://127.0.0.1:8000/products";

  const loadProducts = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSubmit = async (form) => {
    if (editingProduct) {
      await fetch(`${API}/${editingProduct.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setEditingProduct(null);
    } else {
      await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }

    loadProducts();
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
  };

  const handleDelete = async (id) => {
    await fetch(`${API}/${id}`, {
      method: "DELETE",
    });
    loadProducts();
  };

  return (
    <>
    <Navbar/>
    <div className="container mt-4">
      <center><h1 className="text-primary mb-4">Inventario</h1></center>

      <ProductForm
        onSubmit={handleSubmit}
        editingProduct={editingProduct}
        onCancel={() => setEditingProduct(null)}
      />

      <ProductList
        products={products}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  </>
  );
}

export default ProductsPage;