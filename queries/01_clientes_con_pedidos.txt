// 01. Clientes con al menos un pedido
// Colecciones relacionadas: Customers -> Orders por customer_id.
// Retire $limit para consultar todos los resultados.
db.Customers.aggregate([
  {
    $lookup: {
      from: "Orders",
      localField: "customer_id",
      foreignField: "customer_id",
      as: "pedidos"
    }
  },
  { $match: { "pedidos.0": { $exists: true } } },
  { $project: { _id: 0, customer_id: 1, customer_unique_id: 1, cantidadPedidos: { $size: "$pedidos" } } },
  { $limit: 5 }
])
