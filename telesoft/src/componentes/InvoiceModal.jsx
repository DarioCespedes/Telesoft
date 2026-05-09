import generateInvoicePDF from "./generateInvoicePDF";

function InvoiceModal({ sale, onClose }) {

  if (!sale) return null;

  return (
    <div
      className="modal d-block"
      style={{
        backgroundColor: "rgba(0,0,0,0.5)"
      }}
    >

      <div className="modal-dialog modal-lg modal-dialog-centered">

        <div className="modal-content border-0 shadow">

          {/* HEADER */}
          <div className="modal-header">

            <div>

              <h5 className="fw-bold mb-0">
                Factura #{sale.id}
              </h5>

              <small className="text-muted">
                {new Date(sale.fecha).toLocaleString()}
              </small>

            </div>

            <button
              className="btn-close"
              onClick={onClose}
            ></button>

          </div>

          {/* BODY */}
          <div className="modal-body">

            {/* INFO */}
            <div className="row mb-4">

              <div className="col-md-6">

                <h6 className="fw-bold">
                  Usuario
                </h6>

                <p>
                  {sale.user?.name}
                </p>

              </div>

              <div className="col-md-6 text-md-end">

                <h6 className="fw-bold">
                  Total
                </h6>

                <h3 className="text-success fw-bold">
                  ${Number(sale.total).toLocaleString()}
                </h3>

              </div>

            </div>

            {/* TABLA */}
            <table className="table">

              <thead className="table-light">

                <tr>
                  <th>Producto</th>
                  <th>Cantidad</th>
                  <th>Precio</th>
                  <th>Subtotal</th>
                </tr>

              </thead>

              <tbody>

                {sale.details.map(detail => (

                  <tr key={detail.id}>

                    <td>
                      {detail.product?.name}
                    </td>

                    <td>
                      {detail.quantity}
                    </td>

                    <td>
                      ${Number(detail.unit_price).toLocaleString()}
                    </td>

                    <td className="fw-bold">
                      ${Number(detail.subtotal).toLocaleString()}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

          {/* FOOTER */}
         <div className="modal-footer">

                    <button
                        className="btn btn-outline-danger"
                        onClick={() => generateInvoicePDF(sale)}
                    >
                        Descargar PDF
                    </button>

                    <button
                        className="btn btn-secondary"
                        onClick={onClose}
                    >
                        Cerrar
                    </button>

         </div>

        </div>

      </div>

    </div>
  );
}

export default InvoiceModal;