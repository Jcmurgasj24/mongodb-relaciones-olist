// 05. Clientes únicos vinculados a pedidos con puntuación superior a cuatro
db.Reviews.aggregate([
  { $match: { review_score: { $gt: 4 } } },
  {
    $lookup: {
      from: "Orders",
      localField: "order_id",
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
      resenasAltas: { $sum: 1 },
      pedidoIds: { $addToSet: "$order_id" }
    }
  },
  { $sort: { resenasAltas: -1 } },
  { $limit: 10 }
])
