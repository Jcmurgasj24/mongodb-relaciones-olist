# Consultas de agregación

La carpeta contiene los 15 ejercicios de la actividad. Cada pipeline se publica en dos formatos: `.js` para pegar o ejecutar en `mongosh` y `.txt` para lectura directa desde GitHub. El contenido de cada pareja es el mismo.

## Antes de ejecutar

1. Descarga el conjunto Olist y crea las seis colecciones descritas en el informe.
2. Selecciona la base `Brazilian_ECommerce_Public_Dataset_by_Olist` en Compass o `mongosh`.
3. Abre el archivo `.js` y ejecútalo. Los scripts son de solo lectura; el ejercicio 08 incluye por separado el índice recomendado.
4. La mayoría limita la salida a una muestra. Retira `$limit` solo si necesitas todos los resultados.

## Índice

| N.º | Ejercicio |
| --- | --- |
| 01 | Clientes con al menos un pedido |
| 02 | Productos sin reseñas asociadas a sus pedidos |
| 03 | Gasto total por cliente único |
| 04 | Valoración media y reseñas asociadas por producto |
| 05 | Clientes vinculados a reseñas superiores a cuatro |
| 06 | Productos incluidos en cada pedido |
| 07 | Productos con más reseñas asociadas |
| 08 | Pedidos realizados durante 2017 |
| 09 | Productos distintos y precio medio por categoría |
| 10 | Clientes que compraron en más de una categoría |
| 11 | Tres productos con precio máximo más alto y clientes asociados |
| 12 | Más de tres líneas del mismo producto en un pedido |
| 13 | Clientes únicos sin reseñas asociadas a sus pedidos |
| 14 | Número de pedidos por mes |
| 15 | Clientes y productos presentes en pedidos reseñados |

## Notas de interpretación

Las uniones con `Reviews` conectan reseñas con pedidos (`order_id`); no prueban una valoración individual de cada producto. En el ejercicio 12 se cuentan documentos de líneas, no unidades compradas. Las fechas se manejan como texto porque así se importaron en esta actividad. Consulta el informe de `docs/` para revisar el modelo y las limitaciones.
