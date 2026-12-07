// 10. Clientes únicos que compraron en más de una categoría
db.Orders_items.aggregate([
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
      localField: "product_id",
      foreignField: "product_id",
      as: "producto"
    }
  },
  { $unwind: "$producto" },
  { $match: { "producto.product_category_name": { $exists: true, $ne: null } } },
  {
    $group: {
      _id: "$cliente.customer_unique_id",
      categorias: { $addToSet: "$producto.product_category_name" }
    }
  },
  { $match: { $expr: { $gt: [{ $size: "$categorias" }, 1] } } },
  { $project: { _id: 0, customer_unique_id: "$_id", categorias: 1 } },
  { $limit: 10 }
])
