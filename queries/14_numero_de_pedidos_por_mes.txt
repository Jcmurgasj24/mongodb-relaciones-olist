// 14. Número de pedidos por mes calendario
// El campo de fecha se importó como texto en formato YYYY-MM-DD HH:mm:ss.
db.Orders.aggregate([
  { $match: { order_purchase_timestamp: { $type: "string" } } },
  {
    $group: {
      _id: { $substrBytes: ["$order_purchase_timestamp", 0, 7] },
      totalPedidos: { $sum: 1 }
    }
  },
  { $sort: { _id: 1 } }
])
