// 07. Productos con más reseñas asociadas a sus pedidos
// Se cuenta una reseña única por producto, incluso si hay líneas repetidas en el pedido.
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
    $group: {
      _id: { product_id: "$lineas.product_id", review_id: "$review_id" },
      order_id: { $first: "$order_id" }
    }
  },
  {
    $group: {
      _id: "$_id.product_id",
      resenasDePedidosAsociadas: { $sum: 1 },
      pedidos: { $addToSet: "$order_id" }
    }
  },
  {
    $lookup: {
      from: "Products",
      localField: "_id",
      foreignField: "product_id",
      as: "producto"
    }
  },
  { $unwind: { path: "$producto", preserveNullAndEmptyArrays: true } },
  { $sort: { resenasDePedidosAsociadas: -1 } },
  { $limit: 5 },
  {
    $project: {
      _id: 0,
      product_id: "$_id",
      categoria: "$producto.product_category_name",
      resenasDePedidosAsociadas: 1,
      pedidosAsociados: { $size: "$pedidos" }
    }
  }
])
