// 15. Pares cliente-producto incluidos en pedidos con reseña
// La reseña está asociada al pedido, no a cada producto de forma individual.
db.Reviews.aggregate([
  {
    $lookup: {
      from: "Orders_items",
      localField: "order_id",
      foreignField: "order_id",
      as: "lineas"
    }
  },
  { $unwind: "$lineas" },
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
    $lookup: {
      from: "Products",
      localField: "lineas.product_id",
      foreignField: "product_id",
      as: "producto"
    }
  },
  { $unwind: { path: "$producto", preserveNullAndEmptyArrays: true } },
  {
    $group: {
      _id: { customer_unique_id: "$cliente.customer_unique_id", product_id: "$lineas.product_id" },
      pedidosResenados: { $addToSet: "$order_id" },
      puntuacionesDePedido: { $addToSet: "$review_score" },
      categoria: { $first: "$producto.product_category_name" }
    }
  },
  { $sort: { "_id.customer_unique_id": 1, "_id.product_id": 1 } },
  { $limit: 10 },
  {
    $project: {
      _id: 0,
      customer_unique_id: "$_id.customer_unique_id",
      product_id: "$_id.product_id",
      categoria: 1,
      pedidosResenados: 1,
      puntuacionesDePedido: 1
    }
  }
])
