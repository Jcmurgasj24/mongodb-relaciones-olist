// 06. Productos incluidos en cada pedido
// La muestra está ordenada por fecha. Retire $limit para recorrer todos los pedidos.
db.Orders.aggregate([
  { $sort: { order_purchase_timestamp: 1 } },
  { $limit: 10 },
  {
    $lookup: {
      from: "Customers",
      localField: "customer_id",
      foreignField: "customer_id",
      as: "cliente"
    }
  },
  { $unwind: { path: "$cliente", preserveNullAndEmptyArrays: true } },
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
      from: "Products",
      localField: "lineas.product_id",
      foreignField: "product_id",
      as: "producto"
    }
  },
  { $unwind: { path: "$producto", preserveNullAndEmptyArrays: true } },
  {
    $project: {
      _id: 0,
      order_id: 1,
      customer_unique_id: "$cliente.customer_unique_id",
      product_id: "$lineas.product_id",
      categoria: "$producto.product_category_name"
    }
  }
])
