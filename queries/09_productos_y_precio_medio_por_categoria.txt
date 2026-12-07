// 09. Número de productos distintos y precio medio por categoría
// Primero se promedia el precio de cada producto y luego se resumen los productos por categoría.
db.Products.aggregate([
  { $match: { product_category_name: { $exists: true, $ne: null } } },
  {
    $lookup: {
      from: "Orders_items",
      localField: "product_id",
      foreignField: "product_id",
      as: "lineas"
    }
  },
  { $unwind: "$lineas" },
  {
    $group: {
      _id: { product_id: "$product_id", categoria: "$product_category_name" },
      precioMedioProducto: {
        $avg: { $convert: { input: "$lineas.price", to: "double", onError: null, onNull: null } }
      }
    }
  },
  { $match: { precioMedioProducto: { $ne: null } } },
  {
    $group: {
      _id: "$_id.categoria",
      cantidadProductos: { $sum: 1 },
      precioPromedio: { $avg: "$precioMedioProducto" }
    }
  },
  { $sort: { cantidadProductos: -1 } },
  { $limit: 10 }
])
