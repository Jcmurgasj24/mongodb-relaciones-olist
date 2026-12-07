// 02. Productos sin reseñas asociadas a sus pedidos
// La relación Reviews -> Products es indirecta: Products -> Orders_items -> Reviews.
// Una reseña se refiere al pedido completo, no a un producto individual.
db.Products.aggregate([
  {
    $lookup: {
      from: "Orders_items",
      let: { idProducto: "$product_id" },
      pipeline: [
        { $match: { $expr: { $eq: ["$product_id", "$$idProducto"] } } },
        {
          $lookup: {
            from: "Reviews",
            localField: "order_id",
            foreignField: "order_id",
            as: "resenas"
          }
        },
        { $match: { "resenas.0": { $exists: true } } },
        { $limit: 1 }
      ],
      as: "lineasConResena"
    }
  },
  { $match: { "lineasConResena.0": { $exists: false } } },
  { $project: { _id: 0, product_id: 1, product_category_name: 1 } },
  { $limit: 10 }
])
