import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const generateInvoicePDF = (sale) => {

  const doc = new jsPDF();

  // 🔥 HEADER
  doc.setFontSize(22);

  doc.text("ECOFIBER3D", 14, 20);

  doc.setFontSize(12);

  doc.text(`Factura #${sale.id}`, 14, 32);

  doc.text(
    `Fecha: ${new Date(sale.fecha).toLocaleString()}`,
    14,
    40
  );

  doc.text(
    `Usuario: ${sale.user?.name}`,
    14,
    48
  );

  // 🔥 TABLA
  const tableData = sale.details.map(detail => [

    detail.product?.name,

    detail.quantity,

    `$${Number(detail.unit_price).toLocaleString()}`,

    `$${Number(detail.subtotal).toLocaleString()}`
  ]);

  autoTable(doc, {

    startY: 60,

    head: [[
      "Producto",
      "Cantidad",
      "Precio",
      "Subtotal"
    ]],

    body: tableData

  });

  // 🔥 TOTAL
  const finalY = doc.lastAutoTable.finalY + 10;

  doc.setFontSize(16);

  doc.text(
    `TOTAL: $${Number(sale.total).toLocaleString()}`,
    14,
    finalY
  );

  // 🔥 DESCARGAR
  doc.save(`factura_${sale.id}.pdf`);
};

export default generateInvoicePDF;