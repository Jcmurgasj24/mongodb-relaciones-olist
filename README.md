# Relaciones en MongoDB con el conjunto Olist

Proyecto Personal correspondiente a Relaciones en MongoDB

## Objetivo

Practicar relaciones entre colecciones de MongoDB mediante agregaciones con `$lookup`, `$unwind`, `$match`, `$group` y otras etapas, usando el conjunto Brazilian E-Commerce Public Dataset by Olist.

## Contenido

- `docs/`: informe académico en PDF con el desarrollo, resultados, limitaciones y referencias.
- `queries/`: quince pipelines de agregación en formatos `.js` (ejecutable en mongosh) y `.txt` (lectura directa), además de un índice de consultas.
- `evidence/`: capturas seleccionadas de MongoDB Compass.
- `data/`: instrucciones para obtener los datos; los archivos de datos no se incluyen en este repositorio.

## Datos

El conjunto se obtiene desde [Kaggle: Brazilian E-Commerce Public Dataset by Olist](https://www.kaggle.com/olistbr/brazilian-ecommerce). Consulta y respeta la licencia indicada por el proveedor (**CC BY-NC-SA 4.0**). En esta actividad los archivos se importaron como CSV en MongoDB Compass.

## Requisitos

- MongoDB y MongoDB Compass.
- El conjunto Olist descargado localmente desde la fuente indicada.
- Base de datos `Brazilian_ECommerce_Public_Dataset_by_Olist` y las colecciones que se describen en el informe.

## Ejecución

Selecciona la base de datos `Brazilian_ECommerce_Public_Dataset_by_Olist` en Compass o `mongosh`. Consulta `queries/README.md` para ver el índice, las instrucciones de ejecución y las limitaciones. Abre el archivo `.js` del ejercicio y ejecútalo; las consultas incluyen límites de muestra que puedes retirar si necesitas el resultado completo.

## Consideraciones sobre los resultados

Las reseñas del conjunto se relacionan con pedidos, no con productos individuales. Por ello, las métricas que atribuyen una reseña a cada producto de un pedido son aproximaciones. Asimismo, contar documentos de líneas de pedido no equivale a contar unidades compradas.
