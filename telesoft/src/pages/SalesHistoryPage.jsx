import { useEffect, useState } from "react";
import Navbar from "../componentes/Navbar";
import InvoiceModal from "../componentes/InvoiceModal";

function SalesHistoryPage() {

  const [sales, setSales] = useState([]);
  const [filteredSales, setFilteredSales] = useState([]);

  const [dateFilter, setDateFilter] = useState("");
  const [userFilter, setUserFilter] = useState("");

  const [selectedSale, setSelectedSale] = useState(null);

  // 🚀 cargar ventas
  const loadSales = async () => {

    try {

      const res = await fetch("http://127.0.0.1:8000/sales");

      const data = await res.json();

      setSales(data);
      setFilteredSales(data);

    } catch (error) {

      console.error(error);

    }
  };

  useEffect(() => {
    loadSales();
  }, []);

  // 🔎 filtros
  useEffect(() => {

    let filtered = [...sales];

    // 📅 fecha
    if (dateFilter) {

      filtered = filtered.filter(s => {

        const saleDate = new Date(s.fecha)
          .toISOString()
          .split("T")[0];

        return saleDate === dateFilter;
      });
    }

    // 👤 usuario
    if (userFilter) {

      filtered = filtered.filter(s =>
        s.user?.name
          ?.toLowerCase()
          .includes(userFilter.toLowerCase())
      );
    }

    setFilteredSales(filtered);

  }, [dateFilter, userFilter, sales]);

  // 📊 estadísticas
  const today = new Date()
    .toISOString()
    .split("T")[0];

  const todaySales = sales.filter(s => {

    const saleDate = new Date(s.fecha)
      .toISOString()
      .split("T")[0];

    return saleDate === today;
  });

  const totalToday = todaySales.reduce(
    (acc, s) => acc + Number(s.total),
    0
  );

  const totalSales = sales.reduce(
    (acc, s) => acc + Number(s.total),
    0
  );

  return (
    <>
      <Navbar />

      <div className="container-fluid mt-4">

        <div className="row">

          {/* 🔎 SIDEBAR */}
          <div className="col-md-3">

            <div className="card border-0 shadow-sm sticky-top">

              <div className="card-body">

                <h5 className="fw-bold mb-4">
                  Filtros
                </h5>

                {/* 📅 FECHA */}
                <div className="mb-4">

                  <label className="form-label">
                    Fecha
                  </label>

                  <input
                    type="date"
                    className="form-control"
                    value={dateFilter}
                    onChange={(e) =>
                      setDateFilter(e.target.value)
                    }
                  />

                </div>

                {/* 👤 USUARIO */}
                <div className="mb-4">

                  <label className="form-label">
                    Usuario
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Buscar usuario..."
                    value={userFilter}
                    onChange={(e) =>
                      setUserFilter(e.target.value)
                    }
                  />

                </div>

                {/* 🔄 LIMPIAR */}
                <button
                  className="btn btn-outline-secondary w-100"
                  onClick={() => {
                    setDateFilter("");
                    setUserFilter("");
                  }}
                >
                  Limpiar filtros
                </button>

              </div>

            </div>

          </div>

          {/* 📊 CONTENIDO */}
          <div className="col-md-9">

            {/* 🔥 CARDS */}
            <div className="row mb-4">

              <div className="col-md-6">

                <div className="card border-0 shadow-sm">

                  <div className="card-body">

                    <small className="text-muted">
                      Ventas Hoy
                    </small>

                    <h3 className="fw-bold text-primary">
                      {todaySales.length}
                    </h3>

                  </div>

                </div>

              </div>

              <div className="col-md-6">

                <div className="card border-0 shadow-sm">

                  <div className="card-body">

                    <small className="text-muted">
                      Total Hoy
                    </small>

                    <h3 className="fw-bold text-success">
                      ${totalToday.toLocaleString()}
                    </h3>

                  </div>

                </div>

              </div>

            </div>

            {/* 📋 TABLA */}
            <div className="card border-0 shadow-sm">

              <div className="card-body">

                <table className="table table-hover align-middle">

                  <thead className="table-light">

                    <tr>
                      <th>ID</th>
                      <th>Fecha</th>
                      <th>Usuario</th>
                      <th>Total</th>
                      <th>Acciones</th>
                    </tr>

                  </thead>

                  <tbody>

                    {filteredSales.map(s => (

                      <tr key={s.id}>

                        <td>#{s.id}</td>

                        <td>
                          {new Date(s.fecha).toLocaleString()}
                        </td>

                        <td>
                          {s.user?.name}
                        </td>

                        <td className="fw-bold text-success">
                          ${Number(s.total).toLocaleString()}
                        </td>

                        <td>

                          <button
                            className="btn btn-sm btn-outline-primary"
                            onClick={() =>
                              setSelectedSale(s)
                            }
                          >
                            Ver
                          </button>

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* 🔥 MODAL */}
      {
        selectedSale && (

          <InvoiceModal
            sale={selectedSale}
            onClose={() =>
              setSelectedSale(null)
            }
          />

        )
      }

    </>
  );
}

export default SalesHistoryPage;