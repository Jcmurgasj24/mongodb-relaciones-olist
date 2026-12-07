// 13. Clientes únicos cuyos pedidos no tienen reseñas asociadas
db.Customers.aggregate([
  {
    $group: {
      _id: "$customer_unique_id",
      customerIds: { $addToSet: "$customer_id" }
    }
  },
  {
    $lookup: {
      from: "Orders",
      localField: "customerIds",
      foreignField: "customer_id",
      as: "pedidos"
    }
  },
  {
    $lookup: {
      from: "Reviews",
      localField: "pedidos.order_id",
      foreignField: "order_id",
      as: "resenas"
    }
  },
  { $match: { "resenas.0": { $exists: false } } },
  {
    $project: {
      _id: 0,
      customer_unique_id: "$_id",
      cantidadPedidos: { $size: "$pedidos" }
    }
  },
  { $limit: 10 }
])
