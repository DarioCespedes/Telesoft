import { useEffect, useState } from "react";

function ProductForm({ onSubmit, editingProduct, onCancel }) {
  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
    unit_price: "",
    stock: "",
    category_id: "",
    supplier_id: "",
  });

  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);

  // 🔹 cargar categorías y proveedores
  useEffect(() => {
    const loadData = async () => {
      try {
        const [catRes, supRes] = await Promise.all([
          fetch("http://127.0.0.1:8000/categories"),
          fetch("http://127.0.0.1:8000/suppliers"),
        ]);

        const categoriesData = await catRes.json();
        const suppliersData = await supRes.json();

        setCategories(categoriesData);
        setSuppliers(suppliersData);
      } catch (error) {
        console.error("Error cargando datos:", error);
      }
    };

    loadData();
  }, []);

  // 🔹 cargar datos si está editando
  useEffect(() => {
    if (editingProduct) {
      setForm({
        nombre: editingProduct.name || "",
        descripcion: editingProduct.description || "",
        unit_price: editingProduct.unit_price || "",
        stock: editingProduct.stock || "",
        category_id: editingProduct.category_id || "",
        supplier_id: editingProduct.supplier_id || "",
      });
    }
  }, [editingProduct]);

  // 🔹 manejar cambios
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]:
        name === "category_id" || name === "supplier_id"
          ? parseInt(value)
          : value,
    });
  };

  // 🔹 enviar form
  const handleSubmit = async (e) => {
    e.preventDefault();

    await onSubmit(form);

    // limpiar solo si NO está editando
    if (!editingProduct) {
      setForm({
        nombre: "",
        descripcion: "",
        unit_price: "",
        stock: "",
        category_id: "",
        supplier_id: "",
      });
    }
  };

  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-body">

        <h5 className="card-title text-primary mb-3">
          {editingProduct ? "Editar Producto" : "Nuevo Producto"}
        </h5>

        <form onSubmit={handleSubmit} className="row g-3">

          {/* Nombre */}
          <div className="col-md-4">
            <label className="form-label">Nombre</label>
            <input
              type="text"
              className="form-control"
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              required
            />
          </div>

          {/* Descripción */}
          <div className="col-md-4">
            <label className="form-label">Descripción</label>
            <input
              type="text"
              className="form-control"
              name="descripcion"
              value={form.descripcion}
              onChange={handleChange}
            />
          </div>

          {/* Precio */}
          <div className="col-md-2">
            <label className="form-label">Precio</label>
            <input
              type="number"
              className="form-control"
              name="unit_price"
              value={form.unit_price}
              onChange={handleChange}
              required
            />
          </div>

          {/* Stock */}
          <div className="col-md-2">
            <label className="form-label">Stock</label>
            <input
              type="number"
              className="form-control"
              name="stock"
              value={form.stock}
              onChange={handleChange}
              required
            />
          </div>

          {/* Categoría */}
          <div className="col-md-3">
            <label className="form-label">Categoría</label>
            <select
              className="form-select"
              name="category_id"
              value={form.category_id}
              onChange={handleChange}
              required
            >
              <option value="">Seleccionar</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nombre}
                </option>
              ))}
            </select>
          </div>

          {/* Proveedor */}
          <div className="col-md-3">
            <label className="form-label">Proveedor</label>
            <select
              className="form-select"
              name="supplier_id"
              value={form.supplier_id}
              onChange={handleChange}
              required
            >
              <option value="">Seleccionar</option>
              {suppliers.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.company_name}
                </option>
              ))}
            </select>
          </div>

          {/* BOTONES */}
          <div className="col-12 d-flex justify-content-end gap-2 mt-3">

            {editingProduct && (
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={onCancel}
              >
                Cancelar
              </button>
            )}

            <button type="submit" className="btn btn-primary px-4">
              {editingProduct ? "Actualizar" : "Crear"}
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}

export default ProductForm;