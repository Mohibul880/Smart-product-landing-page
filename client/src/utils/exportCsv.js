export function exportOrdersToCsv(orders) {
  const headers = ['Order ID', 'Customer Name', 'Phone', 'Address', 'Quantity', 'Total', 'Status', 'Date', 'Note'];
  const rows = orders.map((o) => [
    o.id,
    o.name,
    o.phone,
    o.address,
    o.quantity,
    o.total,
    o.status,
    new Date(o.createdAt).toLocaleString(),
    o.note || '',
  ]);

  const csv = [headers, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'orders.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
