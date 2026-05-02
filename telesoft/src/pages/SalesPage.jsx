import { useEffect, useState } from "react";
import Cart from "../componentes/Cart";
import Navbar from "../componentes/Navbar";

function SalesPage() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  const API_PRODUCTS = "http://127.0.0.1:8000/products";
  const API_CATEGORIES = "http://127.0.0.1:8000/categories";

  // 🔹 cargar productos
  const loadProducts = async () => {
    const res = await fetch(API_PRODUCTS);
    const data = await res.json();
    setProducts(data);
  };

  // 🔹 cargar categorías
  const loadCategories = async () => {
    const res = await fetch(API_CATEGORIES);
    const data = await res.json();
    setCategories(data);
  };

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);

  // 🛒 agregar al carrito
  const addToCart = (product) => {

  const exist = cart.find(i => i.id === product.id);

  const currentQty = exist ? exist.quantity : 0;

  // 🔴 VALIDAR STOCK
  if (currentQty >= product.stock) {
    alert("No hay suficiente stock disponible");
    return;
  }

  if (exist) {
    setCart(cart.map(i =>
      i.id === product.id
        ? { ...i, quantity: i.quantity + 1 }
        : i
    ));
  } else {
    setCart([...cart, { ...product, quantity: 1 }]);
  }
};

  // 💰 checkout
  const checkout = async () => {
    await fetch("http://127.0.0.1:8000/sales", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        user_id: 1,
        items: cart.map(i => ({
          product_id: i.id,
          quantity: i.quantity
        }))
      })
    });

    setCart([]);
    loadProducts();
  };

  // 🔍 FILTRO COMBINADO
  const filtered = products.filter(p => {

    const matchSearch = p.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory = selectedCategory
      ? p.category?.id === parseInt(selectedCategory)
      : true;

    return matchSearch && matchCategory;
  });

  return (
    <>
    <Navbar />
    <div className="container-fluid mt-4">

      {/* 🔎 HEADER + FILTROS */}
      <div className="d-flex gap-3 mb-4">

        {/* BUSCADOR */}
        <input
          type="text"
          className="form-control"
          placeholder="Buscar producto..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* FILTRO CATEGORÍA */}
        <select
          className="form-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="">Todas las categorías</option>

          {categories.map(c => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </select>

      </div>

      <div className="row">

        {/* 🛍 PRODUCTOS */}
        <div className="col-md-8">

          <div className="row">
            {filtered.map(p => (
              <div className="col-md-3 mb-4" key={p.id}>

                <div className="card border-0 shadow-sm h-100 hover-card">

                  <div className="card-body d-flex flex-column">

                    <h6 className="fw-bold">{p.name}</h6>

                    <p className="text-muted small flex-grow-1">
                      {p.descripcion}
                    </p>

                    <h5 className="text-primary">
                      ${Number(p.unit_price).toLocaleString()}
                    </h5>

                    {/* CATEGORÍA */}
                    <span className="badge bg-info text-dark mb-2">
                      {p.category?.nombre || "Sin categoría"}
                    </span>

                    {/* STOCK */}
                    <span className={`badge mb-3 ${
                      p.stock > 20
                        ? "bg-success"
                        : p.stock > 5
                        ? "bg-warning text-dark"
                        : "bg-danger"
                    }`}>
                      Stock: {p.stock}
                    </span>

                   <button
                      className="btn btn-primary w-100 mt-auto"
                      disabled={p.stock === 0}
                      onClick={() => addToCart(p)}
                    >
                      {p.stock === 0 ? "Sin stock" : "Agregar"}
                    </button>

                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>

        {/* 🛒 CARRITO */}
        <div className="col-md-4">
          <Cart
            cart={cart}
            setCart={setCart}
            onCheckout={checkout}
          />
        </div>

      </div>
    </div>
    </>
  );
}

export default SalesPage;