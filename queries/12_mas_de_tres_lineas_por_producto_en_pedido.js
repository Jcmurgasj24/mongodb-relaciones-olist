// 12. Más de tres líneas del mismo producto dentro de un pedido
// El contador mide documentos de líneas, no unidades compradas.
db.Orders_items.aggregate([
  {
    $group: {
      _id: { order_id: "$order_id", product_id: "$product_id" },
      lineasDelProducto: { $sum: 1 }
    }
  },
  { $match: { lineasDelProducto: { $gt: 3 } } },
  {
    $lookup: {
      from: "Products",
      localField: "_id.product_id",
      foreignField: "product_id",
      as: "producto"
    }
  },
  { $unwind: { path: "$producto", preserveNullAndEmptyArrays: true } },
  {
    $project: {
      _id: 0,
      order_id: "$_id.order_id",
      product_id: "$_id.product_id",
      categoria: "$producto.product_category_name",
      lineasDelProducto: 1
    }
  },
  { $sort: { lineasDelProducto: -1 } },
  { $limit: 10 }
])
