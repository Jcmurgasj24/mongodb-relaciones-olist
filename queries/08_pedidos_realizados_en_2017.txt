// 08. Pedidos realizados durante 2017
// Índice sugerido: db.Orders.createIndex({ order_purchase_timestamp: 1 })
// El rango semiabierto incluye todo 2017 y excluye 2018.
// La comparación como texto funciona con el formato uniforme YYYY-MM-DD HH:mm:ss.
db.Orders.find({
  order_purchase_timestamp: {
    $gte: "2017-01-01 00:00:00",
    $lt: "2018-01-01 00:00:00"
  }
}).sort({ order_purchase_timestamp: 1 }).limit(10)
