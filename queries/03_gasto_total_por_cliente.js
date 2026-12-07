// 03. Gasto total por cliente único
// Primero se consolidan pagos por pedido para evitar duplicar pedidos en las uniones.
db.Orders_payments.aggregate([
  {
    $group: {
      _id: "$order_id",
      gastoPedido: {
        $sum: {
          $convert: { input: "$payment_value", to: "double", onError: 0, onNull: 0 }
        }
      }
    }
  },
  {
    $lookup: {
      from: "Orders",
      localField: "_id",
      foreignField: "order_id",
      as: "pedido"
    }
  },
  { $unwind: "$pedido" },
  {
    $lookup: {
      from: "Customers",
      localField: "pedido.customer_id",
      foreignField: "customer_id",
      as: "cliente"
    }
  },
  { $unwind: "$cliente" },
  {
    $group: {
      _id: "$cliente.customer_unique_id",
      gastoTotal: { $sum: "$gastoPedido" },
      pedidosConPago: { $sum: 1 }
    }
  },
  { $sort: { gastoTotal: -1 } },
  { $limit: 10 }
])
