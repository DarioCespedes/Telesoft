function ProductList({ products = [], onEdit, onDelete }) {
  if (!products.length) {
    return (
      <div className="card shadow-sm border-0">
        <div className="card-body text-center text-muted">
          No hay productos registrados
        </div>
      </div>
    );
  }

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">

        <h5 className="card-title text-primary mb-3">
          Lista de Productos
        </h5>

        <div className="table-responsive">
          <table className="table table-hover align-middle">

            <thead className="table-primary">
              <tr>
                <th>Nombre</th>
                <th>Descripción</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Categoría</th>
                <th>Proveedor</th>
                <th className="text-end">Acciones</th>
              </tr>
            </thead>

            <tbody>
              {products.map((p) => (
                <tr key={p.id}>

                  {/* Nombre */}
                  <td className="fw-semibold">
                    {p.name}
                  </td>

                  {/* Descripción */}
                  <td className="text-muted">
                    {p.descripcion}
                  </td>

                  {/* Precio */}
                  <td>
                    ${Number(p.unit_price).toLocaleString()}
                  </td>

                  {/* Stock con color */}
                  <td>
                    <span
                      className={`badge ${
                        p.stock > 20
                          ? "bg-success"
                          : p.stock > 5
                          ? "bg-warning text-dark"
                          : "bg-danger"
                      }`}
                    >
                      {p.stock}
                    </span>
                  </td>

                  {/* Categoría */}
                  <td>
                    <span className="badge bg-primary">
                      {p.category?.nombre || "Sin categoría"}
                    </span>
                  </td>

                  {/* Proveedor */}
                  <td>
                    <span className="badge bg-secondary">
                      {p.supplier?.company_name || "Sin proveedor"}
                    </span>
                  </td>

                  {/* Acciones */}
                  <td className="text-end">
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      onClick={() => onEdit(p)}
                    >
                      Editar
                    </button>

                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => onDelete(p.id)}
                    >
                      Eliminar
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>
    </div>
  );
}

export default ProductList;