// 11. Tres productos con el precio máximo más alto y clientes de esos pedidos
// Los clientes corresponden a pedidos que contienen una línea con el precio máximo observado.
db.Orders_items.aggregate([
  {
    $group: {
      _id: { product_id: "$product_id", precio: { $convert: { input: "$price", to: "double", onError: null, onNull: null } } },
      pedidos: { $addToSet: "$order_id" }
    }
  },
  { $match: { "_id.precio": { $ne: null } } },
  { $sort: { "_id.product_id": 1, "_id.precio": -1 } },
  {
    $group: {
      _id: "$_id.product_id",
      precioMaximo: { $first: "$_id.precio" },
      pedidosConPrecioMaximo: { $first: "$pedidos" }
    }
  },
  { $sort: { precioMaximo: -1 } },
  { $limit: 3 },
  {
    $lookup: {
      from: "Products",
      localField: "_id",
      foreignField: "product_id",
      as: "producto"
    }
  },
  { $unwind: { path: "$producto", preserveNullAndEmptyArrays: true } },
  {
    $lookup: {
      from: "Orders",
      localField: "pedidosConPrecioMaximo",
      foreignField: "order_id",
      as: "pedidos"
    }
  },
  { $unwind: "$pedidos" },
  {
    $lookup: {
      from: "Customers",
      localField: "pedidos.customer_id",
      foreignField: "customer_id",
      as: "cliente"
    }
  },
  { $unwind: { path: "$cliente", preserveNullAndEmptyArrays: true } },
  {
    $group: {
      _id: "$_id",
      precioMaximo: { $first: "$precioMaximo" },
      categoria: { $first: "$producto.product_category_name" },
      clientesAsociados: { $addToSet: "$cliente.customer_unique_id" }
    }
  },
  {
    $project: {
      _id: 0,
      product_id: "$_id",
      precioMaximo: 1,
      categoria: 1,
      clientesAsociados: 1
    }
  }
])
