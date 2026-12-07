// 04. Valoración media y número de reseñas asociadas por producto
// Las reseñas corresponden al pedido. Cada reseña se cuenta una sola vez por producto.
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
      puntuacion: { $first: "$review_score" },
      order_id: { $first: "$order_id" }
    }
  },
  {
    $group: {
      _id: "$_id.product_id",
      valoracionMediaPedido: { $avg: { $convert: { input: "$puntuacion", to: "double", onError: null, onNull: null } } },
      resenasAsociadas: { $sum: 1 },
      pedidosAsociados: { $addToSet: "$order_id" }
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
  { $sort: { resenasAsociadas: -1 } },
  { $limit: 10 },
  {
    $project: {
      _id: 0,
      product_id: "$_id",
      categoria: "$producto.product_category_name",
      valoracionMediaPedido: 1,
      resenasAsociadas: 1,
      pedidosAsociados: { $size: "$pedidosAsociados" }
    }
  }
])
